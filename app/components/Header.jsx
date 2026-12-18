import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const Header = () => {
  return (
    <div className='w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col justify-center items-center gap-4'>
    <motion.div
      initial={{scale: 0}}
      whileInView={{scale: 1}}
      transition={{duration: 0.8, type: 'spring', stiffness: 100}}
    >

        <Image src={assets.user_image} alt='' className='rounded-full w-32 ' />
      
    </motion.div>
    <motion.h3 
    
    initial={{y : -20, opacity: 0}}
    whileInView={{y: 0, opacity: 1}}
    transition={{duration: 0.6, delay: 0.3}}
    
    className='flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo dark:text-blue-200'
    >Hi! MARVOTA<Image src={assets.hand_icon} alt='' className=' w-6' /></motion.h3>
    <motion.h1 
    
    initial={{y : -30, opacity: 0}}
     whileInView={{y: 0, opacity: 1}}
     transition={{duration: 0.8, delay: 0.5}}

    className='text-3xl sm:text-6xl lg:text-[66px] font-ovo'
    >I LOVE YOU MARVOTA.</motion.h1>
    <motion.p 
    
    initial={{ opacity: 0}}
    whileInView={{ opacity: 1}}
    transition={{duration: 0.6, delay: 0.7}}
    
    
    className='max-w-3xl mx-auto font-Outfit dark:text-blue-200 '>
        I WISH TO BE WITH YOU AT ALL TIMES, I LOVE YOU MARVOTA.
    </motion.p>
    
    </div>
  )
}

export default Header
