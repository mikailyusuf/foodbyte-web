import Image from "next/image";

/** An app screenshot in a simple phone frame. */
export default function Phone({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div className={`device ${className}`}>
      <Image src={src} alt={alt} width={600} height={1300} sizes="(min-width: 1024px) 280px, 45vw" loading={eager ? "eager" : "lazy"} />
    </div>
  );
}
