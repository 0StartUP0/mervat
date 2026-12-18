import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Footer = ({isDarkMode}) => {
  return (
    <div className='mt-2'>
    <div className='text-center '>
        <Image src={isDarkMode? assets.logo : assets.logo_dark} alt='logo' className='w-36 mx-auto mb-2 ' /> 
        <div className='w-max flex items-center gap-2 mx-auto mt-5'>
                <h1 className='font-Ovo text-xl sm:text-2xl md:text-3xl'>B7BK YA MERVAT</h1>
           </div>
    </div>
        <div className='text-center sm:flex items-center justify-between  border-t border-gray-500 mx-[10%] mt-12 py-6 '>
            <p>
            © 2026/2027 Youssef Mustafa. All Rights Reserved.
            </p>
            <ul className='flex items-center gap-10  justify-center mt-4 sm:mt-0'>
                <li><a target='_blank' href="https://github.com/JooE-74?tab=repositories">Github</a></li>
                <li><a target='_blank' href="https://vercel.com/youssef-mustafas-projects">Vercel</a></li>
                <li><a target='_blank' href="https://www.linkedin.com/in/youssef-mustafa-1b4814329/">LinkedIn</a></li>
                <li><a target='_blank' href="https://api.whatsapp.com/send?phone=201111985815">What's App</a></li>
                <li><a target='_blank' href="https://www.facebook.com/JoooE74/">FaceBook</a></li>
            </ul>
        </div>

    </div>
  )
}

export default Footer
