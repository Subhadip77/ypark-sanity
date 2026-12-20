import { IconBase, type IconProps } from "./base";

export function Scooter(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="6" cy="17" r="2.5" />
      <circle cx="18" cy="17" r="2.5" />
      <path d="M6 17h6l4-9h-2.5M16 8h2.5l1.5 6.5" />
    </IconBase>
  );
}
