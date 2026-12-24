import React, { useState } from 'react';
import Paperclip from './Paperclip';

interface Props {
  src: string;
  alt: string;
  caption?: string;
  rotate?: number;
  clip?: boolean;
  fit?: 'cover' | 'contain';
  className?: string;
  href?: string;
  swing?: boolean;
}

const Polaroid: React.FC<Props> = ({
  src,
  alt,
  caption,
  rotate = -2,
  clip = false,
  fit = 'cover',
  className = '',
  href,
  swing = false
}) => {
  const [failed, setFailed] = useState(false);

  const inner = (
    <>
      {clip && <Paperclip className="polaroid-clip" />}
      <div className={`polaroid-photo ${fit === 'contain' ? 'is-contain' : ''}`}>
        {!failed ? (
          <img src={src} alt={alt} onError={() => setFailed(true)} />
        ) : (
          <div className="polaroid-fallback">{alt}</div>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </>
  );

  if (href) {
    return (
      <a
        className={`polaroid polaroid-link ${swing ? 'is-swinging' : ''} ${className}`}
        style={{ ['--tilt' as string]: `${rotate}deg` }}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {inner}
      </a>
    );
  }

  return (
    <figure
      className={`polaroid ${swing ? 'is-swinging' : ''} ${className}`}
      style={{ ['--tilt' as string]: `${rotate}deg` }}
    >
      {inner}
    </figure>
  );
};

export default Polaroid;
