import { db } from "@cap/database";
import { sql } from "drizzle-orm";
import type { TinybirdEventRow } from "./index.ts";

/**
 * View events in the MySQL of Cap, for a server without Tinybird. Every report reads through `Tinybird.querySql`
 * and falls back from the aggregated views to the raw events, so one translation of the raw queries serves them all.
 *
 * The table is made on first use, not by a migration: Tinybird servers never need it. It holds no address.
 */
const TABLE = "local_analytics_events";

const CREATE = `CREATE TABLE IF NOT EXISTS ${TABLE} (
	id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
	timestamp DATETIME NOT NULL,
	session_id VARCHAR(128) NOT NULL,
	user_id VARCHAR(64) NOT NULL,
	tenant_id VARCHAR(64) NOT NULL,
	action VARCHAR(32) NOT NULL,
	pathname VARCHAR(255) NOT NULL,
	video_id VARCHAR(64) NOT NULL,
	country VARCHAR(64) NOT NULL,
	region VARCHAR(64) NOT NULL,
	city VARCHAR(255) NOT NULL,
	browser VARCHAR(64) NOT NULL,
	device VARCHAR(32) NOT NULL,
	os VARCHAR(64) NOT NULL,
	INDEX pathname_time_idx (pathname, timestamp),
	INDEX tenant_time_idx (tenant_id, timestamp)
)`;

let ready: Promise<unknown> | undefined;
const withTable = async () => {
	ready ??= db()
		.execute(sql.raw(CREATE))
		.catch((error) => {
			ready = undefined;
			throw error;
		});
	await ready;
};

/** The MySQL form of a raw ClickHouse query, or `null` for a query on the aggregated views, which do not exist here. */
export const toMySql = (query: string): string | null => {
	const text = query.replace(/\s+/g, " ").trim();
	if (!/^SELECT .* FROM analytics_events WHERE /i.test(text)) return null;
	const translated = text
		.replace(" FROM analytics_events ", ` FROM ${TABLE} `)
		.replace(/\buniq\((\w+)\)/g, "COUNT(DISTINCT $1)")
		.replace(
			/\bformatDateTime\(toStartOf(?:Hour|Day)\((\w+)\), ('[^']*')\)/g,
			"DATE_FORMAT($1, $2)",
		)
		.replace(/\btoDateTime\(('[^']*')\)/g, "$1")
		.replace(
			/\bstartsWith\((\w+), ('[^']*')\)/g,
			"LEFT($1, CHAR_LENGTH($2)) = $2",
		);
	const unknown = translated.match(/\b(?:to[A-Z]\w*|uniq\w*|formatDateTime)\(/);
	if (unknown) throw new Error(`No MySQL form for ${unknown[0]}`);
	return translated;
};

export const queryLocalEvents = async <T>(query: string): Promise<T[]> => {
	const statement = toMySql(query);
	if (statement === null) return [];
	await withTable();
	const [rows] = await db().execute(sql.raw(statement));
	return rows as unknown as T[];
};

const text = (value: string | null | undefined, max: number, empty = "") =>
	(value || empty).slice(0, max);

export const appendLocalEvents = async (rows: TinybirdEventRow[]) => {
	if (rows.length === 0) return;
	await withTable();
	const values = rows.map(
		(row) =>
			sql`(${new Date(row.timestamp).toISOString().slice(0, 19).replace("T", " ")}, ${text(row.session_id, 128)}, ${text(row.user_id, 64)}, ${text(row.tenant_id, 64)}, ${text(row.action, 32)}, ${text(row.pathname, 255)}, ${text(row.video_id, 64)}, ${text(row.country, 64)}, ${text(row.region, 64)}, ${text(row.city, 255)}, ${text(row.browser, 64, "unknown")}, ${text(row.device, 32, "desktop")}, ${text(row.os, 64, "unknown")})`,
	);
	await db().execute(
		sql`INSERT INTO ${sql.raw(TABLE)} (timestamp, session_id, user_id, tenant_id, action, pathname, video_id, country, region, city, browser, device, os) VALUES ${sql.join(values, sql`, `)}`,
	);
};

export const deleteLocalEvents = async (
	datasource: string,
	condition: string,
) => {
	if (datasource !== "analytics_events") return;
	await withTable();
	await db().execute(sql.raw(`DELETE FROM ${TABLE} WHERE ${condition}`));
};
