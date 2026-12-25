import { brand } from "./brand";
import { LOCKUP_MARK, LOCKUP_WORD, MARK } from "./marks";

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
	<div className="flex items-center">
		<svg
			viewBox={hideLogoName ? "0 0 416 367" : "0 0 1404 367"}
			xmlns="http://www.w3.org/2000/svg"
			preserveAspectRatio="xMidYMid meet"
			style={style}
			role="img"
			aria-label={brand.company}
			className={className}
		>
			<Paths
				d={hideLogoName ? MARK : LOCKUP_MARK}
				fill={white ? BLUE_ON_DARK : BLUE}
			/>
			{!hideLogoName && (
				<Paths
					d={LOCKUP_WORD}
					fill={white ? "#f5f5f5" : "#030c24"}
					className={white ? undefined : "fill-gray-12"}
				/>
			)}
		</svg>
		{!hideLogoName && brand.product && (
			<span
				className={`ml-2.5 border-l pl-2.5 text-[15px] font-medium leading-5 whitespace-nowrap ${
					white ? "border-white/25 text-white" : "border-gray-6 text-gray-12"
				}`}
			>
				{brand.product}
			</span>
		)}
	</div>
);
