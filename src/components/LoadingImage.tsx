import { useState, type ComponentProps } from 'react'

type LoadingImageProps = ComponentProps<'img'>

function LoadingImage({ src, alt, className = '', onLoad, onError, ...props }: LoadingImageProps) {
  const [settledSrc, setSettledSrc] = useState<string>()
  const pending = settledSrc !== src

  return (
    <img
      {...props}
      src={src}
      alt={alt}
      decoding="async"
      className={`${className} ${pending ? 'bg-neutral-800 motion-safe:animate-pulse' : ''}`.trim()}
      onLoad={(event) => { setSettledSrc(src); onLoad?.(event) }}
      onError={(event) => { setSettledSrc(src); onError?.(event) }}
    />
  )
}

export default LoadingImage
