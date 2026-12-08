import { motion } from 'motion/react'
import Button from '../components/common/Button'
import { BloomMark } from '../components/common/Logo'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <div className="container-lb flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}>
        <BloomMark className="h-24 w-24" />
      </motion.div>
      <p className="mt-8 font-display text-8xl">404</p>
      <h1 className="mt-2 text-3xl">Oops! This page wandered off to play.</h1>
      <p className="mt-3 max-w-md text-ink-soft">The page you’re looking for doesn’t exist or has moved. Let’s get you back to the fun stuff.</p>
      <div className="mt-8 flex gap-3">
        <Button to="/">Back Home</Button>
        <Button to="/shop" variant="outline">Shop All</Button>
      </div>
    </div>
  )
}
