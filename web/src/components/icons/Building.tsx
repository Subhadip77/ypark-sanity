import { IconBase, type IconProps } from "./base";

export function Building(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="M9 7.5h1.01M14 7.5h1.01M9 11h1.01M14 11h1.01M9 14.5h1.01M14 14.5h1.01M10.5 20.5v-3h3v3" />
    </IconBase>
  );
}
