import { brand } from "./brand";
import { LOCKUP_MARK, LOCKUP_WIDTH, LOCKUP_WORD, MARK } from "./marks";

const BLUE = "#006afa";
const BLUE_ON_DARK = "#4d94ff";

const Paths = ({
	d,
	...props
}: {
	d: string[];
	fill?: string;
	className?: string;
}) => (
	<g {...props} fillRule="evenodd" clipRule="evenodd">
		{d.map((path) => (
			<path key={path.slice(0, 24)} d={path} />
		))}
	</g>
);

/** Same props as the logo of Cap, so no caller changes. */
export const Logo = ({
	className,
	white,
	hideLogoName,
	style,
}: {
	className?: string;
	showVersion?: boolean;
	showBeta?: boolean;
	white?: boolean;
	hideLogoName?: boolean;
	style?: React.CSSProperties;
	viewBoxDimensions?: `${string} ${string} ${string} ${string}`;
}) => (
	<svg
		viewBox={hideLogoName ? "0 0 416 367" : `0 0 ${LOCKUP_WIDTH} 367`}
		xmlns="http://www.w3.org/2000/svg"
		preserveAspectRatio="xMidYMid meet"
		style={style}
		role="img"
		aria-label={`${brand.company} ${brand.product}`}
		className={className}
	>
		<Paths
			d={hideLogoName ? MARK : LOCKUP_MARK}
			fill={white ? BLUE_ON_DARK : BLUE}
			className={white ? undefined : "brand-mark"}
		/>
		{!hideLogoName && (
			<Paths
				d={LOCKUP_WORD}
				fill={white ? "#f5f5f5" : "#030c24"}
				className={white ? undefined : "brand-word"}
			/>
		)}
	</svg>
);
