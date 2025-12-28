import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Ray from './components/Ray'
import GlassSwitch from './components/SwitchComp'

function App() {
  const [isOn, setIsOn] = useState(false)

  return (
    <div className='w-full h-screen relative '>

      <div className='bg-gradient-to-b from-[#003F6D] to-[#006D8B]   w-full h-screen flex items-center justify-center'>

        <div className='absolute top-0 z-30 flex items-center gap-2 justify-between w-full px-8 py-4'>
          <img src="/logo.png" alt="" className='w-44' />
          <GlassSwitch on={isOn} setOn={setIsOn} />
        </div>
        <div className='absolute top-0 left-1/2 transform -translate-x-1/2 h-screen w-full z-20 overflow-y-hidden'>
          <Ray isOn={isOn} />


          {isOn && <img src="/furn.png" alt="" className='w-80 absolute bottom-0 left-1/2 transform -translate-x-1/2' />}
        </div>

        {isOn &&
          <div className='sm:w-10/12 md:w-3/5 lg:w-2/6 flex items-center justify-center flex-col gap-4 relative z-10'>
            <h1 className=' text-4xl text-center text-white font-kugile sm:text-2xl md:text-3xl lg:text-4xl '>Lighting Crafted to   Elevate Every Space</h1>
            <button className='focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 bg-[#003F6D33] backdrop-blur-md border border-white/20 shadow-[inset_0_0_10px_rgba(255,255,255,0.15)] px-5 py-4 rounded-full font-montserrat text-white text-xl'>Get Started</button>
          </div>
        }

        <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0'>
          <img src="/light_bulb.png" alt="" className={`animate-spin [animation-duration:4s]  size-36 ${isOn ? "grayscale opacity-10" : ""}`} />
        </div>
      </div>
    </div>
  )
}

export default App
