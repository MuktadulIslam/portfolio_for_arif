import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Eye, Heart, ExternalLink } from 'lucide-react'

const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Commercial', 'Music Video', 'Documentary', 'Tutorial', 'Short Film']

  // Replace these with your actual YouTube video IDs
  const videos = [
    {
      id: 'dQw4w9WgXcQ',
      title: 'Cinematic Color Grading Tutorial',
      category: 'Tutorial',
      views: '125K',
      likes: '5.2K',
      thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
      description: 'Learn professional color grading techniques used in Hollywood films.'
    },
    {
      id: 'dQw4w9WgXcQ',
      title: 'Commercial Ad - Tech Brand',
      category: 'Commercial',
      views: '89K',
      likes: '3.8K',
      thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
      description: 'High-energy commercial for a leading tech company.'
    },
    {
      id: 'dQw4w9WgXcQ',
      title: 'Music Video - Electronic Artist',
      category: 'Music Video',
      views: '210K',
      likes: '12K',
      thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
      description: 'Vibrant and dynamic music video with creative visual effects.'
    },
    {
      id: 'dQw4w9WgXcQ',
      title: 'Documentary - Urban Stories',
      category: 'Documentary',
      views: '156K',
      likes: '8.9K',
      thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
      description: 'Compelling documentary exploring life in modern cities.'
    },
    {
      id: 'dQw4w9WgXcQ',
      title: 'Short Film - The Last Frame',
      category: 'Short Film',
      views: '342K',
      likes: '18K',
      thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
      description: 'Award-winning short film about a struggling filmmaker.'
    },
    {
      id: 'dQw4w9WgXcQ',
      title: 'Advanced Premiere Pro Tips',
      category: 'Tutorial',
      views: '98K',
      likes: '6.1K',
      thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
      description: 'Pro editing techniques to speed up your workflow.'
    },
  ]

  const filteredVideos = selectedCategory === 'All' 
    ? videos 
    : videos.filter(video => video.category === selectedCategory)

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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section id="blogs" className="py-20 px-4 bg-gradient-to-b from-darker to-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Work</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore my latest video editing projects and tutorials
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                  : 'bg-dark/50 text-gray-400 hover:text-white border border-gray-800 hover:border-primary/50'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Video grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredVideos.map((video, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-dark/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-gray-800 hover:border-primary/50 transition-all group"
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <motion.a
                    href={`https://www.youtube.com/watch?v=${video.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg"
                  >
                    <Play size={28} fill="white" className="text-white ml-1" />
                  </motion.a>
                </div>
                {/* Category badge */}
                <div className="absolute top-3 left-3 px-3 py-1 bg-black/80 backdrop-blur-sm rounded-full text-xs font-semibold text-white">
                  {video.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {video.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{video.description}</p>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Eye size={16} />
                    <span>{video.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart size={16} />
                    <span>{video.likes}</span>
                  </div>
                  <a
                    href={`https://www.youtube.com/watch?v=${video.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto flex items-center gap-1 text-primary hover:underline"
                  >
                    Watch
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://www.youtube.com/@yourchannel"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold shadow-lg"
          >
            View All on YouTube
            <ExternalLink size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Blogs

