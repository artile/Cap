import { describe, expect, it, vi } from "vitest";

vi.mock("@cap/database", () => ({ db: () => ({}) }));

import { toMySql } from "../../../../packages/web-backend/src/Tinybird/local";

describe("toMySql", () => {
	it("translates a raw query of the reports", () => {
		expect(
			toMySql(`
				SELECT
					formatDateTime(toStartOfHour(timestamp), '%Y-%m-%dT%H:00:00Z') as bucket,
					uniq(session_id) as views
				FROM analytics_events
				WHERE action = 'page_hit'
					AND timestamp BETWEEN toDateTime('2026-12-24 10:00:00') AND toDateTime('2026-12-25 10:00:00')
				GROUP BY bucket
				HAVING startsWith(bucket, '20')
			`),
		).toBe(
			"SELECT DATE_FORMAT(timestamp, '%Y-%m-%dT%H:00:00Z') as bucket, COUNT(DISTINCT session_id) as views " +
				"FROM local_analytics_events WHERE action = 'page_hit' " +
				"AND timestamp BETWEEN '2026-12-24 10:00:00' AND '2026-12-25 10:00:00' " +
				"GROUP BY bucket HAVING LEFT(bucket, CHAR_LENGTH('20')) = '20'",
		);
	});

	it("leaves the aggregated views to Tinybird, so the reports fall back to the raw query", () => {
		for (const view of ["analytics_pages_mv", "analytics_sessions_mv"])
			expect(
				toMySql(
					`SELECT uniqMerge(visits) AS views FROM ${view} WHERE date BETWEEN toDate('a') AND toDate('b')`,
				),
			).toBeNull();
	});

	it("refuses a function it does not know, instead of a wrong number", () => {
		expect(() =>
			toMySql(
				"SELECT uniqExact(session_id) AS views FROM analytics_events WHERE action = 'x'",
			),
		).toThrow("No MySQL form for uniqExact(");
	});
});
