import React from 'react'
import img from '../src/main.svg'
import 'remixicon/fonts/remixicon.css'
import { DATA } from './utils/data'
import Project_card from './Component/Project_card'
const Second = () => {
  return (
    <div className='second_pg'>
      <h1 className='text'>My Summary....</h1>
      <p className='p1'>The sun was setting over the horizon, casting a warm orange glow over the landscape. The trees swayed gently in the breeze, their leaves rustling softly. It was a peaceful evening, filled with the sweet scent of blooming flowers and the distant chirping of birds. As the stars began to twinkle in the night sky, the world seemed to slow down, inviting everyone to pause and appreciate the beauty of the moment.</p>
      <div className='Project_container'>
      {
        DATA?.map((project)=>{
          return <Project_card project={project}/>
        })
      }
      </div>
      <div>
        <h1 className='text' >My technology</h1>
        <div className='tech'>
          <span className='t1' >HTML</span>
          <span className='t1'>CSS</span>
          <span className='t1'>JavaScript</span>
          <span className='t1'>React.js</span>
          <span className='t1'>Node.js</span>
        </div>
      </div>
    </div>
  )
}

export default Second
