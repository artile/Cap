import { MARK } from "./marks";

export const LogoBadge = ({ className }: { className: string }) => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		className={className}
		role="img"
		aria-label="MyRemotely"
		viewBox="0 -24.5 416 416"
		preserveAspectRatio="xMidYMid meet"
		style={{ aspectRatio: "1 / 1" }}
	>
		<g
			className="brand-mark"
			fill="#006afa"
			fillRule="evenodd"
			clipRule="evenodd"
		>
			{MARK.map((path) => (
				<path key={path.slice(0, 24)} d={path} />
			))}
		</g>
	</svg>
);
