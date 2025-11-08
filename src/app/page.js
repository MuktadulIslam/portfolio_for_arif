'use client'
import React from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Tools from '@/components/Tools'
import Experience from '@/components/Experience'
import Blogs from '@/components/Blogs'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

function App() {
  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <Hero />
      <Tools />
      <Experience />
      <Blogs />
      <Contact />
      <Footer />
    </div>
  )
}

export default App