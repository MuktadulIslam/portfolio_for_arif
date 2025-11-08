import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Sparkles } from 'lucide-react'

const Hero = () => {
  // Left side images
  const leftImages = [
    { src: '/tools_icon_1.png', delay: 0, duration: 6, x: 5, y: 10 },
    { src: '/tools_icon_2.png', delay: 1, duration: 7, x: 15, y: 40 },
    { src: '/tools_icon_3.png', delay: 0.5, duration: 6.5, x: 10, y: 80 },
  ]

  // Right side images
  const rightImages = [
    { src: '/tools_icon_4.png', delay: 0.8, duration: 6.8, x: 85, y: 15 },
    { src: '/tools_icon_5.png', delay: 1.3, duration: 7.2, x: 80, y: 50 },
    { src: '/tools_icon_6.png', delay: 0.3, duration: 6.3, x: 90, y: 75 },
  ]

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-darker via-dark to-darker max-w-full">
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.2) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, rgba(236, 72, 153, 0.2) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.2) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      />

      {/* Floating tool images - Left side */}
      {leftImages.map((item, index) => (
        <motion.div
          key={`left-${index}`}
          className="absolute w-16 md:w-20 lg:w-24 aspect-square opacity-40 select-none pointer-events-none"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, 25, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <img
            src={item.src}
            alt={`Tool ${index + 1}`}
            className="w-full h-full rounded-xl object-contain drop-shadow-2xl"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
        </motion.div>
      ))}

      {/* Floating tool images - Right side */}
      {rightImages.map((item, index) => (
        <motion.div
          key={`right-${index}`}
          className="absolute w-16 md:w-20 lg:w-24 aspect-square opacity-40 select-none pointer-events-none"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, -25, 0],
            rotate: [0, -10, 10, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <img
            src={item.src}
            alt={`Tool ${index + 4}`}
            className="w-full h-full rounded-xl object-contain drop-shadow-2xl"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="mb-8 flex justify-center"
        >
          <div className="relative mt-16">
            {/* Background blur/color effect */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-pink-500 rounded-full blur-3xl -z-10 transform scale-150"
            />
            
            {/* Glow effect */}
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 40px rgba(99, 102, 241, 0.4)',
                  '0 0 80px rgba(139, 92, 246, 0.6)',
                  '0 0 40px rgba(99, 102, 241, 0.4)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-primary/50 backdrop-blur-sm bg-dark/20 p-1"
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
                <img
                  src="/profile.png"
                  alt="Arif Khan"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=ArifKhan'
                  }}
                />
              </div>
            </motion.div>
            
            {/* Rotating ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 border-4 border-transparent border-t-primary border-r-secondary rounded-full"
            />
            
            {/* Counter-rotating ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 border-4 border-transparent border-b-pink-500 rounded-full"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-8">
            <Sparkles className="text-primary" size={18} />
            <span className="text-primary text-sm font-medium">Video Editor & Content Creator</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2"
        >
          Hi, I'm <span className="text-gradient">Arif Khan</span>
          <br />
          <span className="text-xl md:text-2xl lg:text-3xl">Love To Crafting Your Stories Frame by Frame</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto italic"
        >
          Transforming raw footage into captivating visual experiences that tell compelling stories and engage audiences worldwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#blogs"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold flex items-center gap-2 shadow-lg"
          >
            <Play size={20} fill="white" />
            View My Work
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-primary rounded-full text-white font-semibold hover:bg-primary/10 transition-colors"
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 mb-7"
        >
          {[
            { number: '200+', label: 'Projects Completed' },
            { number: '20+', label: 'Happy Clients' },
            { number: '2+', label: 'Years Experience' },
            { number: '2.5M+', label: 'Views Generated' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-primary rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero

