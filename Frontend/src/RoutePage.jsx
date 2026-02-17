import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import SinglePost from './Pages/SinglePost'
import Post from './Pages/Post'
import CreatePost from './Pages/CreatePost'
import UpdatePost from './Pages/UpdatePost'

function RoutePage() {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/post' element={<Post/>}/>
      <Route path='/post/:id' element={<SinglePost/>}/>
      <Route path='/create' element={<CreatePost/>}/>
      <Route path='/post/:id/update' element={<UpdatePost/>}/>
    </Routes>
  )
}

export default RoutePage