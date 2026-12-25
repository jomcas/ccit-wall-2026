import React from 'react';
import { IconBase, IconProps } from './IconBase';

export const CheckIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M20.3 6.2a1.5 1.5 0 0 1 0 2.12l-9.5 9.5a1.5 1.5 0 0 1-2.12 0L3.7 12.85a1.5 1.5 0 1 1 2.12-2.12l3.92 3.92 8.44-8.45a1.5 1.5 0 0 1 2.12 0Z" />
  </IconBase>
);

export const CheckCircleIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2.2a9.8 9.8 0 1 0 0 19.6 9.8 9.8 0 0 0 0-19.6Zm4.65 7.45a1.25 1.25 0 0 0-1.77-1.77L10.8 11.96l-1.7-1.7a1.25 1.25 0 1 0-1.77 1.77l2.58 2.58a1.25 1.25 0 0 0 1.77 0l4.97-4.96Z"
    />
  </IconBase>
);

export const CircleIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <circle cx="12" cy="12" r="5.5" opacity="0.4" />
  </IconBase>
);

export const AlertCircleIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2.2a9.8 9.8 0 1 0 0 19.6 9.8 9.8 0 0 0 0-19.6Zm-1.15 4.85a1.15 1.15 0 0 1 2.3 0v5.7a1.15 1.15 0 1 1-2.3 0v-5.7ZM12 17.5a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Z"
    />
  </IconBase>
);

export const AlertTriangleIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.45 3.65a1.8 1.8 0 0 1 3.1 0l8.1 14.3a1.8 1.8 0 0 1-1.55 2.7H3.9a1.8 1.8 0 0 1-1.55-2.7l8.1-14.3ZM10.85 9.1a1.15 1.15 0 0 1 2.3 0v4.3a1.15 1.15 0 1 1-2.3 0V9.1ZM12 17.85a1.35 1.35 0 1 0 0-2.7 1.35 1.35 0 0 0 0 2.7Z"
    />
  </IconBase>
);

export const InfoIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2.2a9.8 9.8 0 1 0 0 19.6 9.8 9.8 0 0 0 0-19.6Zm0 4.5a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Zm-1.15 4.85a1.15 1.15 0 0 1 2.3 0v5.2a1.15 1.15 0 1 1-2.3 0v-5.2Z"
    />
  </IconBase>
);

export const InboxIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.1 3.6A2.2 2.2 0 0 0 3 5.3l-1 8.4v4.9a2.2 2.2 0 0 0 2.2 2.2h15.6a2.2 2.2 0 0 0 2.2-2.2v-4.9l-1-8.4a2.2 2.2 0 0 0-2.1-1.7H5.1Zm.2 2.4h13.4l.75 6.4h-4.1l-1.2 2.2h-4.3l-1.2-2.2h-4.1L5.3 6Z"
    />
  </IconBase>
);
