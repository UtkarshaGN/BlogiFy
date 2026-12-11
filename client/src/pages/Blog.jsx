import React, { useEffect, useState } from 'react'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import { useParams } from 'react-router-dom'
import { assets, blog_data, comments_data } from '../assets/assets'
import Moment from'moment'
import Loader from '../components/Loader'

function Blog() {

  const {id}  = useParams()

  const [data, setData] =useState(null)
  const[comments, setComments] = useState([])
  const[name, setName] = useState('')
  const[content, setContent] = useState('')

  const fetchBlogdata = async()=>{
    const data =  (blog_data.find(item =>item._id ===id))

    setData(data)
  }


  const fetchCommentsData = ()=>{
    setComments(comments_data)
  }


  const addComment = (e)=>{
e.preventDeafault()
  }


  useEffect(()=>{
 fetchBlogdata(),
 fetchCommentsData()
  }, [])

  return data ? (
    <>
   <Navbar/>
   <main className='max-w-5xl mx-auto px-6 py-10'>
    {/*blog header */}
    <header className='text-center'>
      <p className='text-md mb-3 text-[#614020]'>Published date on : {Moment(data.createdAt).format('MMMM Do YYYY')} </p>
      <h1 className='text-4xl font-semibold mb-5'>{data.title}</h1>
      <h4 className='  mb-5'>{data.subTitle}</h4>
      <p className='text-md mb-8 text-[#614020] '>Author name</p>
      <img src={data.image} alt='' className='w-full h-90 mb-6 object-cover rounded-3xl'/>
    </header>


    {/* blog content*/}
    <article>
      <p className='mb-8'>{data.description}</p>
    </article>


    {/*all read comments */}
    <section className='my-12'>
      <h4 className='text-xl font-medium mb-6'>Comments({comments.length})</h4>
    
      <div>
        {
          comments.map((item, index)=>(
          <div key={index}  className='p-6 shadow rounded-2xl bg-white flex items-start gap-4 m-2' >
          
          <img className=' w-10 shadow rounded-full bg-amber-500 text-white p-2' src={assets.user_icon} alt="" />
        <div>
        <p className='font-semibold text-xl'>{item.name}</p>
        <p className='font-semibold text-md'>{item.content}</p>
        <p>{Moment(item.createdAt).fromNow()}</p>
        </div>
      </div>
          )
          
          )
        }
       

      </div>

    </section>


    {/*add comment form */}
    <div className='bg-white shadow p-4 my-12 rounded-xl'>
      <h4 className ='font-semibold text-xl mb-3'>Add your comments here</h4>
      <form onSubmit={addComment}>
        <input className ='w-full border border-gray-100 rounded-md mb-3 p-2'
         type='text' 
         placeholder='Enter Your name' 
         value={name}
         onChange={(e)=>setName(e.target.value)}
         required/>

        <textarea className ='w-full border border-gray-100 rounded-md mb-3 p-3'  
        placeholder='comment'
        value={content}
        onChange={(e)=>setContent(e.target.value)}>
        
        </textarea>

        <button className ='px-4 py-2 bg-amber-800 text-white rounded-xl mb-8 cursor-pointer'>Submit</button>
      </form>
    </div>


    {/*Social media icons */}
    <section className='my-12'>
      <h4 className='font-semibold text-xl mt-5'>Share this article on social media</h4>
      <div className='flex items-center gap-3'>
        
      <img src={assets.facebook_icon} alt=""className='w-10 shadow rounded-full bg-amber-500 text-white p-2 mt-4' />
      <img src={assets.twitter_icon} alt=""  className='w-10 shadow rounded-full bg-amber-500 text-white p-2 mt-4'/>
      <img src={assets.googleplus_icon} alt="" className='w-10 shadow rounded-full bg-amber-500 text-white p-2 mt-4'/>
      </div>
    </section>
      
       </main>
      <Footer/>
      </>
   
  ):(<Loader/>)
  
      
    
  
}

export default Blog
