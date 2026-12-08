import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '../../utils/format'

export default function SmartImage({ src, alt, className, imgClassName, eager = false, sizes, ...rest }) {
  const [state, setState] = useState('loading')
  return (
    <div className={cn(/\b(absolute|fixed)\b/.test(className ?? '') ? '' : 'relative', 'overflow-hidden bg-cream-deep', className)}>
      {state === 'loading' && <div className="skeleton absolute inset-0" aria-hidden />}
      {state === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-blush/50 text-ink-soft">
          <ImageOff className="h-6 w-6" aria-hidden />
          <span className="text-xs font-medium">Image unavailable</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={cn(
            'h-full w-full object-cover transition-opacity duration-700',
            state === 'loaded' ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
          {...rest}
        />
      )}
    </div>
  )
}
