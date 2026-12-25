/**
 * How long this server keeps a video. The server deletes old videos with its own job; the web app only tells the
 * owner when, and holds the mark (`settings.keep`) that the job skips.
 *
 * CAP_RETENTION_DAYS is a list of `email domain=days`, comma-separated; `*` is everybody else:
 * `agents.example.com=90,*=365`. Unset, or no match: videos stay.
 */
export const retentionDaysFor = (
	email: string | null | undefined,
	config: string | null | undefined,
): number | null => {
	const domain = email?.trim().toLowerCase().split("@").at(-1);
	let fallback: number | null = null;
	for (const entry of (config ?? "").split(",")) {
		const [name = "", value = ""] = entry.split("=").map((s) => s.trim());
		const days = Number(value);
		if (!Number.isInteger(days) || days <= 0) continue;
		if (name === "*") fallback = days;
		else if (domain && name.toLowerCase() === domain) return days;
	}
	return fallback;
};

export type VideoRetention = {
	/** ISO date on which the server deletes the video. */
	deleteOn: string;
	/** The owner keeps it: `deleteOn` does not count. */
	keep: boolean;
};

export const videoRetention = (
	video: { createdAt: Date; settings?: { keep?: boolean } | null },
	ownerEmail: string | null | undefined,
	config: string | null | undefined,
): VideoRetention | null => {
	const days = retentionDaysFor(ownerEmail, config);
	if (days === null) return null;
	return {
		deleteOn: new Date(
			video.createdAt.getTime() + days * 86_400_000,
		).toISOString(),
		keep: video.settings?.keep === true,
	};
};
