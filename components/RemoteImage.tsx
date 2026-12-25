import Image from "next/image";

/**
 * A dish or vendor picture from the API (Cloudinary and other hosts). Shown as
 * is, so no host list is needed; falls back to the Foodbyte mark.
 */
export default function RemoteImage({ src, alt, className = "" }: { src: string | null | undefined; alt: string; className?: string }) {
  if (!src) {
    return (
      <div className={`flex items-center justify-center bg-brand-soft ${className}`}>
        <Image src="/logo.png" alt="" width={800} height={261} className="w-1/2 max-w-40 opacity-25" />
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
}
