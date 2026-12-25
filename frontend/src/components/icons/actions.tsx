import React from 'react';
import { IconBase, IconProps } from './IconBase';

export const PlusIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M12 3.5a1.6 1.6 0 0 1 1.6 1.6v5.3h5.3a1.6 1.6 0 1 1 0 3.2h-5.3v5.3a1.6 1.6 0 1 1-3.2 0v-5.3H5.1a1.6 1.6 0 1 1 0-3.2h5.3V5.1A1.6 1.6 0 0 1 12 3.5Z" />
  </IconBase>
);

export const EditIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M16.65 2.75a2.1 2.1 0 0 1 2.97 0l1.63 1.63a2.1 2.1 0 0 1 0 2.97l-1.9 1.9-4.6-4.6 1.9-1.9ZM13.3 6.1l4.6 4.6-9.85 9.85a1.5 1.5 0 0 1-.73.4l-4.2.95a.85.85 0 0 1-1.02-1.02l.95-4.2c.06-.28.2-.53.4-.73L13.3 6.1Z" />
  </IconBase>
);

export const ComposeIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M15.6 2.8a2 2 0 0 1 2.83 0l1.77 1.77a2 2 0 0 1 0 2.83l-9.2 9.2-4.6 1.15a.8.8 0 0 1-.97-.97l1.15-4.6 9.02-9.38ZM3.5 19.6a1.2 1.2 0 0 1 1.2-1.2h14.6a1.2 1.2 0 1 1 0 2.4H4.7a1.2 1.2 0 0 1-1.2-1.2Z" />
  </IconBase>
);

export const SendIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M21.4 2.6a1.1 1.1 0 0 0-1.15-.24L3.05 9.25a1.1 1.1 0 0 0 .06 2.06l6.74 2.38 2.38 6.74a1.1 1.1 0 0 0 2.06.06l6.89-17.2a1.1 1.1 0 0 0 .22-.69Z" />
  </IconBase>
);

export const BookmarkIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.4 2.5A2.1 2.1 0 0 0 4.3 4.6v16.15a.85.85 0 0 0 1.34.7L12 17.1l6.36 4.35a.85.85 0 0 0 1.34-.7V4.6a2.1 2.1 0 0 0-2.1-2.1H6.4ZM12 8.2a1.35 1.35 0 1 0 0-2.7 1.35 1.35 0 0 0 0 2.7Z"
    />
  </IconBase>
);

export const ShareIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M17.5 3a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm-11 5.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm11 5.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4ZM8.6 11.4l6.8-3.7-1.1-2-6.8 3.7 1.1 2Zm-1.1 3.2l6.8 3.7 1.1-2-6.8-3.7-1.1 2Z" />
  </IconBase>
);

export const TrashIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.4 2.5A1.6 1.6 0 0 0 7.8 4.1V5H4a1.2 1.2 0 1 0 0 2.4h16a1.2 1.2 0 1 0 0-2.4h-3.8v-.9a1.6 1.6 0 0 0-1.6-1.6H9.4Zm-4 6.6h13.2l-.85 10.7a2 2 0 0 1-2 1.85H8.25a2 2 0 0 1-2-1.85L5.4 9.1Zm4.4 2.8a1 1 0 0 1 1 1v5.2a1 1 0 1 1-2 0v-5.2a1 1 0 0 1 1-1Zm4.4 0a1 1 0 0 1 1 1v5.2a1 1 0 1 1-2 0v-5.2a1 1 0 0 1 1-1Z"
    />
  </IconBase>
);

export const PaperclipIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M16.95 6.55a1.25 1.25 0 0 1 0 1.77l-7.1 7.1a.65.65 0 1 0 .92.92l7.1-7.1a2.1 2.1 0 0 0-2.97-2.97l-7.6 7.6a3.65 3.65 0 0 0 5.16 5.16l6.35-6.35a1.25 1.25 0 1 1 1.77 1.77l-6.35 6.35a6.15 6.15 0 0 1-8.7-8.7l7.6-7.6a4.6 4.6 0 0 1 6.5 6.5l-7.1 7.1a3.15 3.15 0 0 1-4.46-4.46l7.1-7.1a1.25 1.25 0 0 1 1.78.01Z" />
  </IconBase>
);

export const DownloadIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M12 2.8a1.4 1.4 0 0 1 1.4 1.4v7.6l2.4-2.4a1.35 1.35 0 1 1 1.9 1.9l-4.75 4.75a1.35 1.35 0 0 1-1.9 0L6.3 11.3a1.35 1.35 0 1 1 1.9-1.9l2.4 2.4V4.2A1.4 1.4 0 0 1 12 2.8ZM4.2 16.8a1.4 1.4 0 0 1 1.4 1.4v.4h12.8v-.4a1.4 1.4 0 1 1 2.8 0v1.2a2 2 0 0 1-2 2H4.8a2 2 0 0 1-2-2v-1.2a1.4 1.4 0 0 1 1.4-1.4Z" />
  </IconBase>
);

export const RefreshIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M12 3a9 9 0 0 1 7.25 3.68l1.2-1.2a.85.85 0 0 1 1.45.6v4.6a.9.9 0 0 1-.9.9h-4.6a.85.85 0 0 1-.6-1.45l1.36-1.36A6.3 6.3 0 1 0 18.1 13.7a1.35 1.35 0 1 1 2.63.62A9 9 0 1 1 12 3Z" />
  </IconBase>
);

export const PlayIcon: React.FC<IconProps> = (props) => (
  <IconBase {...props}>
    <path d="M6.8 4.45A1.55 1.55 0 0 1 9.15 3.1l11.2 6.85a1.55 1.55 0 0 1 0 2.64l-11.2 6.85a1.55 1.55 0 0 1-2.35-1.32V4.45Z" />
  </IconBase>
);
