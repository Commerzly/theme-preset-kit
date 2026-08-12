import React from 'react';

interface ImageProps {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'lazy' | 'eager';
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  quality?: number;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  layout?: string; // Next.js prop - ignored in our implementation
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  unoptimized?: boolean; // Next.js prop - ignored in our implementation
  draggable?: boolean;
  onLoad?: () => void;
  onError?: () => void;
  onClick?: React.MouseEventHandler<HTMLImageElement>;
}

const Image: React.FC<ImageProps> = ({
  src,
  alt,
  width,
  height,
  className,
  style,
  loading = 'lazy',
  fill = false,
  objectFit = 'cover',
  draggable,
  onLoad,
  onError,
  onClick,
  // Ignore Next.js specific props
  layout,
  unoptimized,
  priority,
  sizes,
  quality,
  placeholder,
  blurDataURL,
  ...props
}) => {
  const imgStyle: React.CSSProperties = {
    ...style,
    ...(fill && {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
    }),
    objectFit: fill ? objectFit : undefined
  };

  return (
    <img
      src={src}
      alt={alt}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      className={className}
      style={imgStyle}
      loading={loading}
      draggable={draggable}
      onLoad={onLoad}
      onError={onError}
      onClick={onClick}
    />
  );
};

export default Image;