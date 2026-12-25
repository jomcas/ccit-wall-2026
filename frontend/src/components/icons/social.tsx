import React from 'react';
import { IconBase, IconProps } from './IconBase';

export interface HeartIconProps extends IconProps {
  /**
   * When false (unliked toggle state), renders a soft duotone solid silhouette
   * that pops to full-opacity solid when true (liked or static badge).
   */
  filled?: boolean;
}

export const HeartIcon: React.FC<HeartIconProps> = ({ filled = true, ...props }) => (
  <IconBase {...props}>
    <path
      opacity={filled ? 1 : 0.36}
      d="M12 21.15c-.4 0-.8-.15-1.12-.4C5.4 16.55 2.4 13.25 2.4 9.15c0-3.3 2.5-5.8 5.7-5.8 1.8 0 3.3.9 3.9 2.15.6-1.25 2.1-2.15 3.9-2.15 3.2 0 5.7 2.5 5.7 5.8 0 4.1-3 7.4-8.48 11.6-.32.25-.72.4-1.12.4Z"
    />
  </IconBase>
);

export const CommentIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2.8c-5.3 0-9.5 3.7-9.5 8.35 0 1.95.75 3.75 2 5.2L3.25 20.3a.85.85 0 0 0 1.07 1.07l4.2-1.25c1.08.35 2.26.53 3.48.53 5.3 0 9.5-3.7 9.5-8.5S17.3 2.8 12 2.8Zm-4.2 7.1a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm4.2 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm4.2 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z"
    />
  </IconBase>
);

export const MessageSquareIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.5 3.2A2.2 2.2 0 0 0 2.3 5.4v10.2a2.2 2.2 0 0 0 2.2 2.2H7l3.7 3.1a.9.9 0 0 0 1.48-.68V17.8h7.32a2.2 2.2 0 0 0 2.2-2.2V5.4a2.2 2.2 0 0 0-2.2-2.2h-15Zm2.8 5.3a1.1 1.1 0 0 1 1.1-1.1h7.2a1.1 1.1 0 1 1 0 2.2H8.4a1.1 1.1 0 0 1-1.1-1.1Zm0 3.8a1.1 1.1 0 0 1 1.1-1.1h4.6a1.1 1.1 0 1 1 0 2.2H8.4a1.1 1.1 0 0 1-1.1-1.1Z"
    />
  </IconBase>
);

export const BellIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2.3c-3.55 0-6.3 2.75-6.3 6.3v4.45l-1.95 2.72a.95.95 0 0 0 .77 1.51h14.96a.95.95 0 0 0 .77-1.51L18.3 13.05V8.6c0-3.55-2.75-6.3-6.3-6.3ZM9.1 18.75a3.05 3.05 0 0 0 5.8 0H9.1Z"
    />
  </IconBase>
);
