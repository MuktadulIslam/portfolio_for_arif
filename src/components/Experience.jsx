import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      role: 'Video Editor',
      company: 'Chirtopoth',
      location: 'Remote',
      period: 'June 2025 - Present',
      description: 'Creating and editing engaging video content for digital platforms, working remotely to deliver high-quality video projects.',
      achievements: [
        'Delivering professional video content for diverse projects',
        'Managing remote workflow efficiently',
        'Maintaining consistent quality standards',
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      role: 'Video Editor',
      company: 'Studio 999',
      location: 'Mirpur-1, Shahali Thana, Dhaka',
      period: 'January 2025 - Present',
      description: 'Professional video editing for studio productions, working on various creative projects and delivering polished final outputs.',
      achievements: [
        'Editing studio-quality video content',
        'Collaborating with production team on creative projects',
        'Meeting tight deadlines while maintaining quality',
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      role: 'Video Editor',
      company: 'Brand Promotion',
      location: 'Mirpur-1, Dhaka',
      period: 'August 2024 - Present',
      description: 'Editing promotional videos and brand content, helping businesses enhance their visual presence through compelling video storytelling.',
      achievements: [
        'Creating engaging promotional content for brands',
        'Delivering marketing videos that drive engagement',
        'Working with multiple brand campaigns',
      ],
      color: 'from-orange-500 to-red-500'
    },
    {
      role: 'Video Editor',
      company: 'Darkmotin',
      location: 'Remote',
      period: 'May 2024 - Present',
      description: 'Remote video editing position focusing on content creation and post-production work for digital media projects.',
      achievements: [
        'Successfully managing remote video editing projects',
        'Editing diverse content types',
        'Building strong client relationships',
      ],
      color: 'from-green-500 to-emerald-500'
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 bg-gradient-to-b from-dark to-darker">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A journey through my professional growth in video editing and post-production
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary via-secondary to-pink-500"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 md:mb-16 flex flex-col ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } items-center`}
            >
              {/* Timeline dot */}
              <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-dark z-10"></div>

              {/* Horizontal connecting line */}
              <div className={`hidden md:block absolute left-1/2 w-1/12 h-0.5 bg-gradient-to-r ${
                index % 2 === 0 ? 'origin-left -translate-x-full from-primary to-transparent' : 'origin-right from-transparent to-primary'
              }`}></div>

              {/* Content card */}
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className={`w-full md:w-5/12 bg-dark/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-800 hover:border-primary/50 transition-all ${
                  index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'
                }`}
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center mb-4`}>
                  <Briefcase className="text-white" size={24} />
                </div>

                {/* Role and company */}
                <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
                <p className="text-xl text-primary font-semibold mb-3">{exp.company}</p>

                {/* Meta info */}
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 mb-4">{exp.description}</p>

                {/* Achievements */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-300">Key Achievements:</p>
                  {exp.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="flex items-start gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.color} mt-2 flex-shrink-0`}></div>
                      <p className="text-sm text-gray-400">{achievement}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

