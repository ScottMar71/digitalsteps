import Image from "next/image";

type EditorialImageProps = {
  src: string;
  alt: string;
  /** Preload only the single above-the-fold hero image. */
  preload?: boolean;
  tone?: "light" | "dark";
  sizes?: string;
  /** Fade the picture in once, when it reaches the viewport. */
  reveal?: boolean;
};

/**
 * Framed 4:3 picture. Source files are already 4:3, so cover does not crop
 * faces or the three-step geometry.
 */
export function EditorialImage({
  src,
  alt,
  preload = false,
  tone = "light",
  sizes = "(max-width: 800px) calc(100vw - 2rem), 36rem",
  reveal = false,
}: EditorialImageProps) {
  const toneClass = tone === "dark" ? "editorial editorial-dark" : "editorial";
  return (
    <figure className={reveal ? `${toneClass} reveal-self` : toneClass} data-reveal={reveal ? "" : undefined}>
      <Image
        src={src}
        alt={alt}
        width={1152}
        height={864}
        sizes={sizes}
        preload={preload}
        className="editorial-img"
      />
    </figure>
  );
}
