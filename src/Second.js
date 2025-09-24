import React from 'react'
import img from '../src/main.svg'
import 'remixicon/fonts/remixicon.css'
import { DATA } from './utils/data'
import Project_card from './Component/Project_card'
const Second = () => {
  return (
    <div className='second_pg'>
      <h1 className='text'> Summary....</h1>
      <p className='p1'>I am a Frontend Developer proficient in HTML, CSS, JavaScript, and React.js,  in creating responsive, interactive, and user-friendly web applications. I specialize in building clean layouts with HTML and CSS, implementing dynamic functionality using JavaScript, and developing reusable components with React. I am skilled in optimizing performance, ensuring cross-browser compatibility, and following best coding practices. I enjoy turning design concepts into functional web experiences and continuously learning new technologies to deliver high-quality solutions.</p>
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
          <span className='t1'>JAVASCRIPT</span>
          <span className='t1'>REACT.JS</span>
          <span className='t1'>NODE.JS</span>
        </div>
      </div>
    </div>
  )
}

export default Second
