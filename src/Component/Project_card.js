import React from 'react'
import 'remixicon/fonts/remixicon.css'
// import Second from '../Second'
import img from '../main.svg'
const Project_card = (project) => {

       console.log()
  return (
    <div>
       <div className='Project_card'>
        <div className='project-links'>
          <a href={project?.project?.github_link}><span><i className="ri-github-fill"></i></span></a>
          <a href={project?.project?.live_link}><span><i class="ri-chrome-fill"></i></span></a>
          
        </div>
        <div className=''>
          <img src={img} height={'130px'}/>
        </div>
        <h2>{project?.project?.name}</h2>
        <p>{project?.project?.info}</p>
       </div>
    </div>
  )
}

export default Project_card
