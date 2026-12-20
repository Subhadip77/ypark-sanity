import { IconBase, type IconProps } from "./base";

export function ArrowUpRight(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 17L17 7" />
      <path d="M8.5 7H17v8.5" />
    </IconBase>
  );
}
