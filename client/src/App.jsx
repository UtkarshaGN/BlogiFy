import React from 'react'
import Home from './pages/Home'
import Blog from './pages/Blog'
import { Routes, Route} from 'react-router-dom'
import Layout from './pages/admin/Layout'
import Dashboard from './pages/admin/Dashboard'
import Comments from './pages/admin/Comments'
import ListBlog from './pages/admin/ListBlog'
import AddBlog from './pages/admin/addBlog'
import Login from './components/admin/Login'

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element ={<Home/>}></Route>
        <Route path = '/blog/:id' element = {<Blog/>}></Route>
         {/*admin routes */}

        <Route path='/admin' element={false ? <Layout/>: <Login/>}>
        <Route index element={<Dashboard/>}/>
        <Route path='addBlog' element={<AddBlog/>}></Route>
        <Route path='listBlog' element={<ListBlog/>}></Route>
        <Route path='comments' element={<Comments/>}></Route>
        </Route>
      </Routes>
      
    </div>
  )
}

export default App
