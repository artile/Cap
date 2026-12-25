import { randomUUID } from "node:crypto";
import * as Db from "@cap/database/schema";
import type { User, Video } from "@cap/web-domain";
import { drizzle } from "drizzle-orm/mysql2";
import { Effect } from "effect";
import { createPool, type Pool } from "mysql2/promise";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

// Runs every report of the analytics page against a real MySQL server, without Tinybird.

const fixture = vi.hoisted(() => ({ database: undefined as unknown }));
vi.mock("@cap/database", () => ({ db: () => fixture.database }));
vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
	cookies: async () => ({ get: () => undefined }),
	headers: async () => new Headers(),
}));

const databaseUrl = process.env.CAP_INFRA_TEST_DATABASE_URL;
const id = () => randomUUID().replaceAll("-", "").slice(0, 15);
const database = () => fixture.database as ReturnType<typeof drizzle>;

describe.runIf(Boolean(databaseUrl))("views without Tinybird", () => {
	let pool: Pool;
	const orgId = id();
	const ownerId = id();
	const videoId = id();
	const quiet = id();

	beforeAll(async () => {
		if (!databaseUrl) throw new Error("Missing isolated test database URL.");
		const url = new URL(databaseUrl);
		if (
			!["127.0.0.1", "localhost"].includes(url.hostname) ||
			!/^\/cap_infra_[a-z0-9_]+$/.test(url.pathname)
		)
			throw new Error("These tests require a session-scoped local database.");
		pool = createPool({ uri: databaseUrl, connectionLimit: 4 });
		fixture.database = drizzle(pool);
		Object.assign(process.env, {
			NEXT_PUBLIC_WEB_URL: "http://localhost",
			WEB_URL: "http://localhost",
			DATABASE_URL: databaseUrl,
			NEXTAUTH_SECRET: "synthetic-test-secret-that-is-long-enough",
			NEXTAUTH_URL: "http://localhost",
			CAP_AWS_BUCKET: "synthetic",
			CAP_AWS_REGION: "us-east-1",
			CAP_AWS_ACCESS_KEY: "synthetic",
			CAP_AWS_SECRET_KEY: "synthetic",
			NODE_ENV: "test",
		});
		for (const video of [videoId, quiet])
			await database()
				.insert(Db.videos)
				.values({
					id: video as never,
					ownerId: ownerId as never,
					orgId: orgId as never,
					name: "It's a \\ video",
					createdAt: new Date(Date.now() - 200 * 86_400_000),
				});
	});
	afterAll(async () => {
		await pool?.end();
	});

	it("counts people, not page loads, in every report", async () => {
		const { Tinybird } = await import("@cap/web-backend");
		const { runPromise } = await import("@/lib/server");
		const { getVideoViewCount } = await import("@/lib/video-view-count");
		const { getOrgAnalyticsData } = await import(
			"@/app/(org)/dashboard/analytics/data"
		);
		const view = (
			session: string,
			hoursAgo: number,
			more: Record<string, string> = {},
		) => ({
			timestamp: new Date(Date.now() - hoursAgo * 3_600_000).toISOString(),
			session_id: session,
			action: "page_hit",
			tenant_id: orgId,
			video_id: videoId,
			pathname: `/s/${videoId}`,
			browser: "Chrome",
			device: "desktop",
			os: "macOS",
			...more,
		});
		expect(await getVideoViewCount(videoId)).toEqual({ count: 0 });

		await runPromise(
			Effect.gen(function* () {
				const tinybird = yield* Tinybird;
				expect(tinybird.enabled).toBe(false);
				yield* tinybird.appendEvents([
					view("anna", 2),
					view("anna", 1),
					view("bob", 3, {
						browser: "Mobile Safari",
						device: "mobile",
						os: "iOS",
						country: "US",
						city: "O'Fallon",
					}),
					view("old", 24 * 120),
					view("other", 1, { tenant_id: "another", pathname: "/s/another" }),
				]);
			}),
		);

		expect(await getVideoViewCount(videoId)).toEqual({ count: 3 });
		expect(await getVideoViewCount(videoId, { rangeDays: 7 })).toEqual({
			count: 2,
		});
		expect(await getVideoViewCount(quiet)).toEqual({ count: 0 });

		for (const range of ["24h", "7d", "30d"] as const) {
			const report = await getOrgAnalyticsData(orgId, range);
			expect(report.breakdowns.topCaps).toMatchObject([
				{ id: videoId, name: "It's a \\ video", views: 2 },
			]);
			expect(
				report.chart.reduce((sum, row) => sum + row.views, 0),
			).toBeGreaterThanOrEqual(2);
			expect(report.breakdowns.browsers.map((r) => [r.name, r.views])).toEqual([
				["Chrome", 1],
				["Safari", 1],
			]);
			expect(report.breakdowns.devices.map((r) => r.name).sort()).toEqual([
				"Desktop",
				"Mobile",
			]);
			expect(report.breakdowns.operatingSystems).toHaveLength(2);
			expect(report.breakdowns.countries.map((r) => r.name)).toEqual(["US"]);
			expect(report.breakdowns.cities.map((r) => r.name)).toEqual(["O'Fallon"]);
		}
		expect(
			(await getOrgAnalyticsData(orgId, "lifetime", undefined, videoId)).counts
				.views,
		).toBeGreaterThanOrEqual(3);
	});

	it("gives the counts of the cards", async () => {
		const { Videos } = await import("@cap/web-backend");
		const { runPromise } = await import("@/lib/server");
		const counts = await runPromise(
			Effect.gen(function* () {
				const service = yield* Videos;
				return yield* service.getAnalyticsBulkForOwner(
					[videoId, quiet] as Video.VideoId[],
					ownerId as User.UserId,
				);
			}),
		);
		expect(counts).toEqual([{ count: 3 }, { count: 0 }]);
	});

	it("deletes the events of a workspace", async () => {
		const { Tinybird } = await import("@cap/web-backend");
		const { runPromise } = await import("@/lib/server");
		const { getVideoViewCount } = await import("@/lib/video-view-count");
		await runPromise(
			Effect.gen(function* () {
				const tinybird = yield* Tinybird;
				for (const name of ["analytics_events", "analytics_pages_mv"])
					yield* tinybird.deleteData(name, `tenant_id IN ('${orgId}')`);
			}),
		);
		expect(await getVideoViewCount(videoId)).toEqual({ count: 0 });
	});
});
