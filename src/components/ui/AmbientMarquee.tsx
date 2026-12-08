import { useRef, type ComponentProps } from "react";
import Marquee from "react-fast-marquee";
import { useInView } from "framer-motion";
import { useMediaQuery } from "../../hooks/useMediaQuery";

export default function AmbientMarquee(props: ComponentProps<typeof Marquee>) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "60px" });
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  return <div ref={ref} className="min-w-0 w-full overflow-hidden"><Marquee {...props} play={visible && !reduced} /></div>;
}