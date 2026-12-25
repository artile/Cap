import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
	user: { id: "owner" } as { id: string } | null,
	found: true,
	updates: [] as unknown[],
	conditions: [] as unknown[],
}));

vi.mock("@cap/database/auth/session", () => ({
	getCurrentUser: async () => mocks.user,
}));
vi.mock("@cap/database", () => ({
	db: () => ({
		select: () => ({
			from: () => ({
				where: async (condition: unknown) => {
					mocks.conditions.push(condition);
					return mocks.found ? [{ id: "video" }] : [];
				},
			}),
		}),
		update: () => ({
			set: (values: unknown) => ({
				where: async (condition: unknown) => {
					mocks.updates.push(values);
					mocks.conditions.push(condition);
				},
			}),
		}),
	}),
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

import type { Video } from "@cap/web-domain";
import { MySqlDialect } from "drizzle-orm/mysql-core";
import { setVideoKeep } from "@/actions/videos/keep";
import { retentionDaysFor, videoRetention } from "@/lib/video-retention";

const id = "video" as Video.VideoId;
const toSql = (value: unknown) => new MySqlDialect().sqlToQuery(value as never);
const patch = () =>
	toSql((mocks.updates[0] as { settings: unknown }).settings).params;

describe("setVideoKeep", () => {
	beforeEach(() => {
		mocks.user = { id: "owner" };
		mocks.found = true;
		mocks.updates = [];
		mocks.conditions = [];
	});

	it("sets the mark, and takes the key away again", async () => {
		await setVideoKeep(id, true);
		expect(patch()).toEqual(['{"keep":true}']);
		mocks.updates = [];
		await setVideoKeep(id, false);
		expect(patch()).toEqual(['{"keep":null}']);
	});

	it("reads and writes only a video of the caller", async () => {
		await setVideoKeep(id, true);
		for (const condition of mocks.conditions) {
			expect(toSql(condition).params).toEqual(["video", "owner"]);
		}
	});

	it("refuses a stranger and a signed-out visitor", async () => {
		mocks.found = false;
		await expect(setVideoKeep(id, true)).rejects.toThrow("Video not found");
		mocks.user = null;
		await expect(setVideoKeep(id, true)).rejects.toThrow("Unauthorized");
		expect(mocks.updates).toEqual([]);
	});
});

describe("retention", () => {
	const config = "agents.example.com=90, *=365";

	it("takes the days of the domain, else those of everyone", () => {
		expect(retentionDaysFor("bot@Agents.Example.com", config)).toBe(90);
		expect(retentionDaysFor("ann@example.com", config)).toBe(365);
		// The end of a longer domain is another domain.
		expect(retentionDaysFor("x@my.agents.example.com", config)).toBe(365);
	});

	it("says nothing when the server deletes nothing", () => {
		expect(retentionDaysFor("ann@example.com", undefined)).toBeNull();
		expect(retentionDaysFor("ann@example.com", "other.example=5")).toBeNull();
		expect(retentionDaysFor("ann@example.com", "*=0,*=x")).toBeNull();
		expect(
			videoRetention({ createdAt: new Date() }, "ann@example.com", ""),
		).toBeNull();
	});

	it("counts from the day the video was made and carries the mark", () => {
		const createdAt = new Date("2026-12-25T10:00:00Z");
		expect(videoRetention({ createdAt }, "ann@example.com", config)).toEqual({
			deleteOn: "2027-12-25T10:00:00.000Z",
			keep: false,
		});
		expect(
			videoRetention(
				{ createdAt, settings: { keep: true } },
				"bot@agents.example.com",
				config,
			),
		).toEqual({ deleteOn: "2027-03-25T10:00:00.000Z", keep: true });
	});
});
