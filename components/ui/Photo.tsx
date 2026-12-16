import { Img } from "@/components/ui/Img";
import { photoSrc } from "@/lib/photos";

type Props = { kind: string; id: string; alt: string; className?: string; sizes?: string; priority?: boolean };

/** Fill-mode real photo for an illustrated slot. Parent must be `relative` with a size. */
export function Photo({ kind, id, alt, className, sizes, priority }: Props) {
  return <Img src={photoSrc(id, kind)} alt={alt} className={className} sizes={sizes} priority={priority} />;
}
