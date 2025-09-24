import React from 'react'
import img from './main.svg'
import Particles from './Component/Bg_img'
import Second from './Second'
const App = () => {
  return (
    <>
      <div className='first-container'>
        <div className='particles-container'>
          <Particles />
        </div>
        <div className='hero0'>
          <div className='hero1'>
            <div className='hero3'>
              <h1 className='text'> I Am  Poonam  Deore</h1>
              <h1 className='text1'>Fronted Developer</h1>
              <p className='textp'>
                I am a passionate Frontend Developer with strong expertise in HTML, CSS, JavaScript, and React.js, dedicated to building responsive, interactive, and user-friendly web applications. I have hands-on experience creating clean and efficient layouts with HTML5 and CSS3, implementing dynamic functionality using JavaScript, and developing reusable, component-based interfaces with React.js. I focus on translating design ideas into functional websites while ensuring cross-browser compatibility, mobile responsiveness, and smooth user experiences.
              </p>

            </div>
            <div>  
              <a href='https://drive.google.com/file/d/1L0WhJaCLUVzc7wvn6UUT1nT1I8cPBNPx/view?usp=drivesdk'><button className='b'>Resume</button> </a>
              
            </div>
          </div>

          <div className='hero2'>
            <div className='image'>
              <img src={img} height={'100%'} width={'100%'} />
            </div>
          </div>

        </div>
      </div>


      <Second />

    </>

  )
}

export default App
