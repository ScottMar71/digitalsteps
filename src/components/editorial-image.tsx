import Image from "next/image";

type EditorialImageProps = {
  src: string;
  alt: string;
  /** Preload only the single above-the-fold hero image. */
  preload?: boolean;
  tone?: "light" | "dark";
  sizes?: string;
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
}: EditorialImageProps) {
  return (
    <figure className={tone === "dark" ? "editorial editorial-dark" : "editorial"}>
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
