"use server";

import { db } from "@cap/database";
import { getCurrentUser } from "@cap/database/auth/session";
import { videos } from "@cap/database/schema";
import type { Video } from "@cap/web-domain";
import { and, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";

/** The mark that the retention job of the server skips. `null` in a merge patch takes the key away. */
export async function setVideoKeep(videoId: Video.VideoId, keep: boolean) {
	const user = await getCurrentUser();
	if (!user) throw new Error("Unauthorized");

	const owned = and(eq(videos.id, videoId), eq(videos.ownerId, user.id));
	const [video] = await db()
		.select({ id: videos.id })
		.from(videos)
		.where(owned);
	if (!video) throw new Error("Video not found");

	await db()
		.update(videos)
		.set({
			settings: sql`JSON_MERGE_PATCH(COALESCE(${videos.settings}, JSON_OBJECT()), CAST(${JSON.stringify({ keep: keep ? true : null })} AS JSON))`,
		})
		.where(owned);
	revalidatePath(`/s/${videoId}`);

	return { keep };
}
