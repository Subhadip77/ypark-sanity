import { IconBase, type IconProps } from "./base";

export function ParkingBay(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="4" y="3" width="16" height="18" rx="4" />
      <path d="M9.5 17V7.5h3.75a2.75 2.75 0 0 1 0 5.5H9.5" />
    </IconBase>
  );
}
