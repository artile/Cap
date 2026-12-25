"use client";

import { DropdownMenuItem } from "@cap/ui";
import type { Video } from "@cap/web-domain";
import { useMutation } from "@tanstack/react-query";
import { InfinityIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { setVideoKeep } from "@/actions/videos/keep";
import { toast } from "@/components/lazy-toast";
import type { VideoRetention } from "@/lib/video-retention";
import { formatDeleteDate } from "./retention-date";

/** Owner menu: keep this video, or let the server delete it on its date. */
export default function KeepVideoMenuItem({
	videoId,
	retention,
}: {
	videoId: Video.VideoId;
	retention: VideoRetention;
}) {
	const { refresh } = useRouter();
	const date = formatDeleteDate(retention.deleteOn);
	const change = useMutation({
		mutationFn: () => setVideoKeep(videoId, !retention.keep),
		onSuccess: ({ keep }) => {
			toast.success(
				keep
					? "This video stays until you delete it"
					: `This video will be deleted on ${date}`,
			);
			refresh();
		},
		onError: () => toast.error("Failed to change how long the video stays"),
	});

	return (
		<DropdownMenuItem
			role="menuitemcheckbox"
			aria-checked={retention.keep}
			onClick={() => change.mutate()}
			disabled={change.isPending}
			className="flex items-center gap-2 rounded-lg"
		>
			<InfinityIcon className="size-3.5" />
			<p className="text-sm text-gray-12">Keep forever</p>
			<span className="ml-auto pl-3 text-xs text-gray-10">
				{retention.keep ? "On" : `Until ${date}`}
			</span>
		</DropdownMenuItem>
	);
}
