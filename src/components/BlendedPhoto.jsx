import React, { useState } from 'react';

export default function BlendedPhoto({
  src,
  alt,
  fallbackGradient,
  className = '',
  imgClassName = '',
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: fallbackGradient }}
    >
      {!imgFailed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover opacity-80 transition-transform duration-700 ease-out ${imgClassName}`}
        />
      )}
      {/* Four-edge atmospheric vignette so the photograph melts into #080B10 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B10] via-[#080B10]/35 to-[#080B10]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080B10] via-transparent to-[#080B10]/80"
      />
    </div>
  );
}
