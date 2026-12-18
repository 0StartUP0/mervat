import { assets, infoList, toolsData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "motion/react"

const About = ({isDarkMode}) => {
  return (
    <motion.div id='about' 

    initial={{opacity: 0}}
    whileInView={{opacity: 1}}
    transition={{duration: 1}}
    
    
    
    
    className='w-full px-[12%] py-10 scroll-mt-20 '>
      <motion.h4 
      
      initial={{opacity: 0, y: -20}}
      whileInView={{opacity: 1, y: 0}}
      transition={{duration: 0.5, delay: 0.3}}
    
      className='text-center mb-2 text-lg font-Ovo'>Introduction</motion.h4>
      <motion.h2 
      initial={{opacity: 0, y: -20}}
      whileInView={{opacity: 1, y: 0}}
      transition={{duration: 0.5, delay: 0.5}}
      className='text-center text-5xl font-Ovo'>ABOUT YOU</motion.h2>

       <motion.div
       initial={{opacity: 0, }}
       whileInView={{opacity: 1, }}
       transition={{duration: 0.8}}
       className='flex w-full flex-col lg:flex-row items-center gap-20 my-20 '>
            <motion.div
            initial={{opacity: 0, scale:0.9}}
      whileInView={{opacity: 1, scale:1}}
      transition={{duration: 0.6}}
            className='w-64 sm:w-80 rounded-3xl max-w-none'>
                    <Image src={assets.profile_img} alt='user' className='w-full rounded-3xl' />
            </motion.div>
            <motion.div
            initial={{opacity: 0 }}
            whileInView={{opacity: 1}}
            transition={{duration: 0.6, delay: 0.8}}
            className='flex-1'>
            <p className='mb-10 max-w-xl font-Ovo text-xl dark:text-blue-200 '>
The most beautiful and beautiful girl in the whole world, I fell in love with you in a second, you are hidden from any girl and this is the most beautiful in you, the joy of the world in you, your smile is very sweet, the sweet is called Mervat            </p>
            </motion.div>
       </motion.div>

    </motion.div>
  )
}

export default About
