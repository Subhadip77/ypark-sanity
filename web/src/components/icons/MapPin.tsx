import { IconBase, type IconProps } from "./base";

export function MapPin(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 21s6.5-5.6 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.25" />
    </IconBase>
  );
}
