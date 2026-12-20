import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils/cn";

export type AnnouncementBarProps = {
  text: string;
  href?: string;
  /** Disabled by default in the shell until Sanity supplies announcement content in P2. */
  enabled?: boolean;
  className?: string;
};

export function AnnouncementBar({
  text,
  href,
  enabled = false,
  className,
}: AnnouncementBarProps) {
  if (!enabled || !text) return null;
  return (
    <div className={cn("bg-ink-950 text-white", className)}>
      <Container className="flex min-h-10 items-center justify-center gap-2 py-2 text-center text-small">
        {href ? (
          <a href={href} className="link-underline text-white">
            {text}
          </a>
        ) : (
          <span>{text}</span>
        )}
      </Container>
    </div>
  );
}
