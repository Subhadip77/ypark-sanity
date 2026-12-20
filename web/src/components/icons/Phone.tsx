import { IconBase, type IconProps } from "./base";

export function Phone(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 5h3M11 18.5h2" />
    </IconBase>
  );
}
