import { IconBase, type IconProps } from "./base";

export function Qr(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="4" y="4" width="6" height="6" rx="1.5" />
      <rect x="14" y="4" width="6" height="6" rx="1.5" />
      <rect x="4" y="14" width="6" height="6" rx="1.5" />
      <path d="M14 14h2.5v2.5H14zM19.5 14v.01M14 19.5h.01M19.5 19.5v.01M19.5 16.75v.01" />
    </IconBase>
  );
}
