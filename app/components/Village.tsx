import { villageSvg } from "@/lib/village-art";

/** The home page's drawing of Churchtown (lib/village-art.ts), drawn on the server as inline SVG. */
export default function Village() {
  return <div className="village" dangerouslySetInnerHTML={{ __html: villageSvg() }} />;
}
