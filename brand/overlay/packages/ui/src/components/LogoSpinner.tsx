/** A plain ring: callers spin it, and a spinning house reads as a fault. */
export const LogoSpinner = ({ className }: { className: string }) => (
	<svg
		className={className}
		xmlns="http://www.w3.org/2000/svg"
		fill="none"
		viewBox="0 0 40 40"
		aria-hidden="true"
	>
		<circle
			cx="20"
			cy="20"
			r="16"
			stroke="#4d94ff"
			strokeOpacity="0.3"
			strokeWidth="4"
		/>
		<path
			d="M20 4a16 16 0 0 1 16 16"
			stroke="#4d94ff"
			strokeWidth="4"
			strokeLinecap="round"
		/>
	</svg>
);
