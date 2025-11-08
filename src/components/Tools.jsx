import React from 'react'
import { motion } from 'framer-motion'
import { Scissors, Video, Palette, Music, Monitor, Zap } from 'lucide-react'

const Tools = () => {
  const tools = [
    {
      category: 'Video Editing',
      icon: Video,
      tools: ['Adobe Premiere Pro', 'Wondershare Filmora', 'Clipchamp', 'CapCut'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      category: 'Motion Graphics & VFX',
      icon: Zap,
      tools: ['Adobe After Effects'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      category: 'Design Tools',
      icon: Palette,
      tools: ['Adobe Illustrator'],
      color: 'from-orange-500 to-red-500'
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section id="tools" className="py-20 px-4 bg-gradient-to-b from-darker to-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Tools & <span className="text-gradient">Technology</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Mastering the industry's leading software to deliver exceptional results
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {tools.map((toolCategory, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-dark/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-800 hover:border-primary/50 transition-all group"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${toolCategory.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <toolCategory.icon className="text-white" size={28} />
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-white">
                {toolCategory.category}
              </h3>
              
              <div className="space-y-2">
                {toolCategory.tools.map((tool, toolIndex) => (
                  <div
                    key={toolIndex}
                    className="flex items-center gap-2 text-gray-400 group-hover:text-gray-300 transition-colors"
                  >
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${toolCategory.color}`}></div>
                    <span className="text-sm">{tool}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills bars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-dark/50 backdrop-blur-lg rounded-2xl p-8 border border-gray-800"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Expertise Level</h3>
          <div className="space-y-6">
            {[
              { skill: 'Video Editing', level: 85 },
              { skill: 'Motion Graphics & VFX', level: 70 },
              { skill: 'Graphic Design', level: 75 },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="text-white font-medium">{item.skill}</span>
                  <span className="text-primary font-bold">{item.level}%</span>
                </div>
                <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Tools

