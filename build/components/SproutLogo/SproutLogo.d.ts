import { CSSProperties, ReactNode, ReactPortal, ReactElement, JSXElementConstructor } from 'react';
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
declare const SproutLogo: ({ src, fallback, alt, className, style, width, height, renderGlyph, }: SproutLogoProps) => string | number | bigint | boolean | Iterable<ReactNode> | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | import("react/jsx-runtime").JSX.Element | null | undefined;
export default SproutLogo;
//# sourceMappingURL=SproutLogo.d.ts.map