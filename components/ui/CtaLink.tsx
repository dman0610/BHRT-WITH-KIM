import Link from "next/link";
import { cn } from "@/lib/utils";
import { ctaStyles, type CtaVariant } from "@/components/ui/cta";

type CtaLinkProps = React.ComponentProps<typeof Link> & {
  variant?: CtaVariant;
};

/**
 * A link styled as a button.
 *
 * Replaces the `<Link><Button>…</Button></Link>` pattern used across the site,
 * which rendered an <a> wrapping a <button>. That is invalid HTML (interactive
 * content inside interactive content), gave keyboard users two tab stops for
 * one action, and left the click target the inner button's size rather than
 * the link's.
 *
 * Booking clicks are still counted: BookingIntent listens for any
 * `a[href^="/book"]`, so nothing here needs to know about analytics.
 */
export default function CtaLink({
  variant = "primary",
  className,
  ...props
}: CtaLinkProps) {
  return <Link className={cn(ctaStyles[variant], className)} {...props} />;
}
