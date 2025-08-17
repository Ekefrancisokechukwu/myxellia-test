import { IconProps } from "./icons.type";

export function CaretArrowRIght({
  fill = "#191919",
  width = "5",
  height = "8",
  className,
  ...props
}: IconProps) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 5 8"
      fill={fill}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M4.25 4L0.875 7.375L0.875 0.625L4.25 4Z" />
    </svg>
  );
}
