import React, { useState } from 'react'
import RoutePage from './RoutePage'
import { useNavigate, useNavigation } from 'react-router-dom'

function App() {
  const navigate=useNavigate()
  return (
   <>
   <nav>
     <div className='text-6xl font-bold text-center bg-blue-500 py-5'>Navbar</div>
   </nav>
    <div className='bg-green-400 py-2 px-6 rounded inline-block m-2' onClick={()=>navigate("/")}>Home-Page</div>
   <div className='bg-green-400 py-2 px-6 rounded inline-block m-2' onClick={()=>navigate("/post")}>Post-Page</div>
   <div className='bg-green-400 py-2 px-6 rounded inline-block m-2' onClick={()=>navigate("/create")}>Create-Post</div>
    <RoutePage/>
   </>
  )
}

export default App