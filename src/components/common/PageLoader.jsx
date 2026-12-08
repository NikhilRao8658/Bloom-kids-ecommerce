import { BloomMark } from './Logo'

export default function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Loading">
      <BloomMark className="h-12 w-12 animate-spin [animation-duration:2.4s]" />
    </div>
  )
}
