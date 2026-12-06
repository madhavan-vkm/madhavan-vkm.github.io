import { site } from "@/data/profile";

type Props = {
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Executive portrait (shown in the hero only). To replace the photo, overwrite
 * /public/images/madhavan-v.jpg with a high-resolution square image.
 */
export default function Portrait({ priority = false, className = "" }: Props) {
  return (
    <div className={`portrait ${className}`}>
      <img
        src={site.photo}
        alt={`${site.name}, ${site.titleParts[0]}`}
        width={1024}
        height={1024}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
      />
    </div>
  );
}
