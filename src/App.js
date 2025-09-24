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
            <h1 className='text'>I Am Vaishnavi Jagtap ❤️</h1>
            <h1 className='text1'>Fronted Developer</h1>
            <p className='textp'>
              The sun was setting over the horizon, casting a warm orange glow over the landscape. The trees swayed gently in the breeze, their leaves rustling softly. It was a peaceful evening, filled with the sweet scent of blooming flowers and the distant chirping of birds. As the stars began to twinkle in the night sky, the world seemed to slow down, inviting everyone to pause and appreciate the beauty of the moment.
            </p>
             
          </div>
          <div>
            <button  className='b'>Resume</button>
          </div>
        </div>
        
        <div className='hero2'>
          <div className='image'>
            <img src={img} height={'100%'} width={'100%'} />
          </div>
        </div>

      </div>
    </div>

    
    <Second/>

    </>

  )
}

export default App
