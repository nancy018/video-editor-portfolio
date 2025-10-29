'use client'
import { motion } from 'framer-motion'
import VideoLightbox from './VideoLightbox'
export default function WorkCard({ item }){
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="block rounded-2xl overflow-hidden shadow-lg bg-white/60 backdrop-blur">
      <div className="aspect-video bg-gray-800">
        <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{item.title}</h3>
        <p className="text-sm mt-1">Short project descriptor</p>
        <div className="mt-3">
          <VideoLightbox videoSrc={item.video} triggerLabel="Play" />
        </div>
      </div>
    </motion.div>
  )
}
