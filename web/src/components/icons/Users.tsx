import { IconBase, type IconProps } from "./base";

export function Users(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19.5c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5" />
      <path d="M15.5 5.8a3 3 0 0 1 0 5.4M17 15.3c1.8.5 3 1.9 3.5 4.2" />
    </IconBase>
  );
}
