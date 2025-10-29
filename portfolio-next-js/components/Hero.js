'use client'
import { motion } from 'framer-motion'
export default function Hero(){
  return (
    <header className="relative h-screen flex items-center">
      <video className="absolute inset-0 w-full h-full object-cover" autoPlay loop muted playsInline>
        <source src="/hero-loop.mp4" type="video/mp4" />
      </video>
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-bold">
          I edit bold stories — <span className="text-accent">reels & ads</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-6 text-lg max-w-3xl mx-auto">
          Short one-liner about style, tools, and availability.
        </motion.p>
        <motion.div initial={{ scale: 0.96 }} animate={{ scale: 1 }} transition={{ delay: 0.4 }} className="mt-8 flex justify-center gap-4">
          <a href="#work" className="btn">Watch my reel</a>
          <a href="#contact" className="btn-outline">Contact</a>
        </motion.div>
      </div>
      <div className="absolute inset-0 bg-black/30" />
    </header>
  )
}
