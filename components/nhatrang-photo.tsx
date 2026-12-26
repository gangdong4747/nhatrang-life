import { PhotoWatermark } from '@/components/photo-watermark';

export function NhatrangPhoto({
  src,
  alt,
  width,
  height,
  priority = false,
  className = '',
  sizes = '(max-width: 640px) 92vw, (max-width: 1040px) 46vw, 360px',
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <span className={`photo-frame ${className}`.trim()}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
      <PhotoWatermark />
    </span>
  );
}
