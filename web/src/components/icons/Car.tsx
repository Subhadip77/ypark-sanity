import { IconBase, type IconProps } from "./base";

export function Car(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 16v-3.2l1.8-4.3A2 2 0 0 1 7.65 7h8.7a2 2 0 0 1 1.85 1.5L20 12.8V16" />
      <path d="M4 13h16" />
      <circle cx="7.5" cy="16.5" r="1.5" />
      <circle cx="16.5" cy="16.5" r="1.5" />
    </IconBase>
  );
}
