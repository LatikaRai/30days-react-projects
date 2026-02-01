import React from 'react'

const ExtraInfo = (props) => {
  return (
    <div>
      <h1 className='pt-8 text-lg font-bold'>About Me</h1>
      <p className='leading-5 font-semibold'>{props.about}</p>
      <h1 className='pt-6 text-lg font-bold'>Skills</h1>
      <p className='leading-5'>{props.skills.map((skill, idx) =>(
        <span key={idx} className='block font-semibold'>{skill}</span>
      ))}</p>
      <div className='flex items-center gap-5 text-2xl pt-6'>
        <i class="ri-linkedin-box-fill"></i>
        <i class="ri-instagram-fill"></i>
        <i class="ri-twitter-x-line"></i>
        <i class="ri-facebook-fill"></i>
      </div>
    </div>
  )
}

export default ExtraInfo
