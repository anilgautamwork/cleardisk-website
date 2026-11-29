import Image from 'next/image';

// A real ClearDisk capture of generated sample files, linked to full size.
export function Screenshot({
  name,
  alt,
  caption,
}: {
  name: string;
  alt: string;
  caption: string;
}) {
  const src = `/guides/cleardisk-${name}.jpg`;
  return (
    <figure className="guide-figure">
      <a href={src} aria-label="Open screenshot at full size">
        <Image
          unoptimized
          src={src}
          alt={alt}
          width={2200}
          height={1496}
          loading="lazy"
          decoding="async"
        />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
