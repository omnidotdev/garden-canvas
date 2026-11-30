import { useState } from "react";

import { isImageUrl } from "../../lib/utils";

import type { CSSProperties, ReactNode } from "react";

// Shown when a sprout has neither a usable logo nor an emoji
const DEFAULT_GLYPH = "🌱";

interface SproutLogoProps {
  /** The sprout's logo: an image URL, or an emoji/glyph rendered as text. */
  src?: string;
  /** Emoji rendered when `src` is not an image or the image fails to load. */
  fallback?: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  width?: number;
  height?: number;
  /** Render the glyph shown in place of an image. */
  renderGlyph: (glyph: string) => ReactNode;
}

/**
 * A sprout's logo with an emoji fallback. An image URL renders as an <img>;
 * if it fails to load (404, CORS, bad host) the sprout's emoji is rendered
 * instead, so a broken logo never shows a broken-image icon.
 */
const SproutLogo = ({
  src,
  fallback,
  alt,
  className,
  style,
  width,
  height,
  renderGlyph,
}: SproutLogoProps) => {
  // Remember which source failed rather than a flag, so a new `src` gets a
  // fresh attempt without an effect to reset state
  const [failedSrc, setFailedSrc] = useState<string>();

  if (src && isImageUrl(src) && failedSrc !== src) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        style={style}
        width={width}
        height={height}
        onError={() => setFailedSrc(src)}
      />
    );
  }

  const glyph = (!isImageUrl(src) && src) || fallback || DEFAULT_GLYPH;

  return renderGlyph(glyph);
};

export default SproutLogo;
