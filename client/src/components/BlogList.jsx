import React, { useState } from 'react'
import {blog_data, blogCategories} from '../assets/assets'
import BlogCard from './BlogCard'

function BlogList() {

const [menu, setMenu]  = useState('All')
    
  return (

    <>
      <div>
        {/*blog category
        
        1. First item – Receives the value: .map() takes each element from the blogCategories array one by one.
       2. key={item} – Identifies each element: React uses this unique key to identify each item in the list and efficiently update the UI. It doesn't check the array itself.
        3. {item} – Displays the value: Shows the current item inside the button.*/}
           <div className='flex justify-center gap-4 my-10 '>
           
                {blogCategories.map((item)=>(
                    <button onClick={()=>setMenu(item)}
                    key={item}
                     className={`cursor-pointer px-4 py-2 rounded-full
                     ${
                        menu===item 
                        ? 'bg-amber-700 text-white'
                        : 'bg-transparent text-amber-900'
                     }
                     
                     `}>
                        {item}
                    </button>
                ))
                }
           
           </div>

          {/*Blog cards */}
          

          <div className='grid grid-cols-3 gap-10 bg-[#FFF8F2] items-center py-4 px-12'>
          {blog_data.filter((blog)=>menu === "All"? true : blog.category ===menu).
          map((blog)=> <BlogCard key={blog._id} blog={blog}/>)}

          </div>
      </div>
    </>
  )
}

export default BlogList
