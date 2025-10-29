'use client'
import * as Dialog from '@radix-ui/react-dialog'
import { motion } from 'framer-motion'

export default function VideoLightbox({ videoSrc, triggerLabel }){
  return (
    <Dialog.Root>
      <Dialog.Trigger className="btn">{triggerLabel || 'Play'}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60" />
        <Dialog.Content className="fixed inset-0 flex items-center justify-center p-6">
          <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full max-w-4xl bg-black rounded-lg overflow-hidden">
            <div className="relative aspect-video">
              <video controls playsInline src={videoSrc} className="w-full h-full object-cover" />
            </div>
            <div className="p-3 text-right">
              <Dialog.Close className="btn-outline">Close</Dialog.Close>
            </div>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
