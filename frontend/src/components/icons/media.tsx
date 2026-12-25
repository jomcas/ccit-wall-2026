import React from 'react';
import { IconBase, IconProps } from './IconBase';

export const ImageIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.7 3.2A2.2 2.2 0 0 0 2.5 5.4v13.2a2.2 2.2 0 0 0 2.2 2.2h14.6a2.2 2.2 0 0 0 2.2-2.2V5.4a2.2 2.2 0 0 0-2.2-2.2H4.7Zm3.5 5.6a1.85 1.85 0 1 0 0-3.7 1.85 1.85 0 0 0 0 3.7Zm-3.1 9.5 4.15-4.7 2.5 2.5 3.6-4.25 3.55 6.45H5.1Z"
    />
  </IconBase>
);

export const CameraIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.6 3.8a1.5 1.5 0 0 1 1.3-.75h4.2a1.5 1.5 0 0 1 1.3.75l1.05 1.8H19.4a2.2 2.2 0 0 1 2.2 2.2v10.6a2.2 2.2 0 0 1-2.2 2.2H4.6a2.2 2.2 0 0 1-2.2-2.2V7.8a2.2 2.2 0 0 1 2.2-2.2h2.95L8.6 3.8ZM12 9.4a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 0 0 0-7.8Z"
    />
  </IconBase>
);

export const UploadIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M12 3.1a1.35 1.35 0 0 1 .95.4l4.75 4.75a1.35 1.35 0 1 1-1.9 1.9l-2.4-2.4v7.65a1.4 1.4 0 1 1-2.8 0V7.75l-2.4 2.4a1.35 1.35 0 1 1-1.9-1.9l4.75-4.75a1.35 1.35 0 0 1 .95-.4ZM4.2 16.8a1.4 1.4 0 0 1 1.4 1.4v.4h12.8v-.4a1.4 1.4 0 1 1 2.8 0v1.2a2 2 0 0 1-2 2H4.8a2 2 0 0 1-2-2v-1.2a1.4 1.4 0 0 1 1.4-1.4Z" />
  </IconBase>
);

export const UploadCloudIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.6 3.8A5.7 5.7 0 0 0 6.1 8.1 4.45 4.45 0 0 0 6.45 17H10.7v-4.2l-1.5 1.5a1.15 1.15 0 0 1-1.63-1.63l3.6-3.6a1.15 1.15 0 0 1 1.63 0l3.6 3.6a1.15 1.15 0 0 1-1.63 1.63l-1.5-1.5V17h4.58a4.2 4.2 0 0 0 .5-8.37A5.7 5.7 0 0 0 11.6 3.8Zm-.9 13.2h2.6v3.1a1.3 1.3 0 1 1-2.6 0V17Z"
    />
  </IconBase>
);
