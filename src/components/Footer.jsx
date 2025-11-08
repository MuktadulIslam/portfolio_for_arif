import React from 'react'
import { motion } from 'framer-motion'
import { Heart, ArrowUp } from 'lucide-react'

const Footer = () => {
	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	const currentYear = new Date().getFullYear()

	const quickLinks = [
		{ name: 'Home', href: '#home' },
		{ name: 'Tools', href: '#tools' },
		{ name: 'Experience', href: '#experience' },
		{ name: 'Blogs', href: '#blogs' },
		{ name: 'Contact', href: '#contact' },
	]

	const services = [
		'Video Editing',
		'Color Grading',
		'Motion Graphics',
		'Sound Design',
		'Visual Effects',
	]

	return (
		<footer className="bg-darker border-t border-gray-800">
			<div className="max-w-7xl mx-auto px-4 py-6">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
					{/* Brand */}
					<div className="col-span-1 md:col-span-2">
						<motion.div
							whileHover={{ scale: 1.05 }}
							className="text-2xl font-bold text-gradient mb-4 inline-block"
						>
							Arif Khan
						</motion.div>
						<p className="text-gray-400 mb-4 max-w-md">
							Professional video editor transforming raw footage into captivating visual stories. Specializing in video editing, color grading, and post-production services.
						</p>
						<p className="text-gray-500 text-sm">
							Available for freelance projects and collaborations worldwide.
						</p>
					</div>

					<div className="col-span-1 md:col-span-2 flex justify-between">
						{/* Quick Links */}
						<div className='w-full'>
							<h3 className="text-white font-semibold mb-4">Quick Links</h3>
							<ul className="space-y-2">
								{quickLinks.map((link, index) => (
									<li key={index}>
										<a
											href={link.href}
											className="text-gray-400 hover:text-primary transition-colors text-sm"
										>
											{link.name}
										</a>
									</li>
								))}
							</ul>
						</div>

						{/* Services */}
						<div className='w-full'>
							<h3 className="text-white font-semibold mb-4">Services</h3>
							<ul className="space-y-2">
								{services.map((service, index) => (
									<li key={index} className="text-gray-400 text-sm">
										{service}
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>

				{/* Bottom Bar */}
				<div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
					<p className="text-gray-400 text-sm text-center md:text-left">
						© {currentYear} Arif Khan. All rights reserved. Made with{' '}
						<Heart className="inline text-red-500" size={16} fill="currentColor" /> for creative storytelling.
					</p>

					{/* Scroll to top button */}
					<motion.button
						onClick={scrollToTop}
						whileHover={{ scale: 1.1, y: -2 }}
						whileTap={{ scale: 0.9 }}
						className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center shadow-lg hover:shadow-primary/50 transition-shadow"
						aria-label="Scroll to top"
					>
						<ArrowUp size={20} className="text-white" />
					</motion.button>
				</div>

				{/* Credit */}
				<div className="mt-4 text-center">
					<p className="text-gray-500 text-xs">
						Designed and developed with modern web technologies
					</p>
				</div>
			</div>
		</footer>
	)
}

export default Footer

