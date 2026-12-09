import Image from "next/image";

/** Foto mengisi wadahnya (object-fit: cover) dengan perlakuan hitam-putih. */
export function Photo({
  src,
  alt,
  sizes = "100vw",
  priority = false,
  className = "",
  imgClassName = "",
  position = "center",
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  position?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-field-grey ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`photo object-cover ${imgClassName}`}
        style={{ objectPosition: position }}
      />
    </div>
  );
}
