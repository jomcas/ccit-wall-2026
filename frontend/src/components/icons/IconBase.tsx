import React from 'react';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  /** Pixel or CSS size applied to both width and height (default: 18) */
  size?: number | string;
  /** Accessible title; when omitted and no aria-label is set, icon is aria-hidden */
  title?: string;
}

interface IconBaseProps extends IconProps {
  children: React.ReactNode;
}

/**
 * Shared wrapper for CCIT Wall's Editorial Ink Stamp solid SVG icon set.
 * All glyphs live on a 24x24 optical grid with fill="currentColor" and
 * fill-rule="evenodd" negative-space cutouts so they inherit CSS colors
 * cleanly across light (Cork) and dark (Charcoal) themes.
 */
export const IconBase: React.FC<IconBaseProps> = ({
  size = 18,
  title,
  style,
  children,
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden,
  ...rest
}) => {
  const isLabeled = Boolean(title || ariaLabel);
  const resolvedAriaHidden =
    ariaHidden !== undefined ? ariaHidden : isLabeled ? undefined : true;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      focusable="false"
      role={isLabeled ? 'img' : undefined}
      aria-label={ariaLabel || title}
      aria-hidden={resolvedAriaHidden}
      style={{ flexShrink: 0, display: 'inline-block', verticalAlign: 'middle', ...style }}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
};
