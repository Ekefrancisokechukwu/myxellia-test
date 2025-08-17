import { IconProps } from "./icons.type";

export function CaretArrowLeft({
  fill = "none",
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
      <path d="M0.75 4L4.125 0.625L4.125 7.375L0.75 4Z" fill="#191919" />
    </svg>
  );
}
