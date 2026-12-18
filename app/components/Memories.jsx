import { assets, workData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion" // ✅ صححنا import

const Memories = ({ isDarkMode }) => {
  return (
    <motion.div
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      transition={{ duration: 1 }}
      id='memories'
      className='w-full px-[12%] py-10 scroll-mt-20 '
    >
      <motion.h4
        initial={{ y: -20, opacity: 1 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.1 }}
        className='text-center mb-2 text-lg font-Ovo'
      >
          Memories
      </motion.h4>

      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className='text-center text-5xl font-Ovo'
      >
        YOU ARE THE BEST IN MY LIFE
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.3 }}
        className='text-center max-w-1xl mx-auto mt-5 mb-12 font-Ovo dark:text-blue-200'
      >
        
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.3 }}
        className='grid grid-cols-auto my-10 gap-5 dark:text-black '
      >
        {workData.map((project, index) => (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            key={index}
            className='block'
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className='aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative cursor-pointer group'
              style={{ backgroundImage: `url(${project.bgImage})` }}
            >
              <div className='bg-white w-10/12 rounded-md absolute bottom-3 left-1/2 -translate-x-1/2 py-3 px-5 flex items-center justify-between duration-500 group-hover:bottom-7'>
                <div>
                  <h2 className='font-semibold my-1'>{project.title}</h2>
                  <p className='text-sm text-gray-700'>{project.description}</p>
                </div>

                <div className='border rounded-full border-black w-9 aspect-square flex items-center justify-center shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition dark:text-white dark:border-white dark:hover:bg-darkHover'>
                  <Image src={assets.send_icon} alt='send icon' className='w-5' />
                </div>
              </div>
            </motion.div>
          </a>
        ))}
      </motion.div>

      
    </motion.div>
  );
};

export default Memories;
