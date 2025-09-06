import React, { useState } from 'react'
import AddBlog from './AddBlog'
import ManageBlog from './ManageBlog'

export default function BlogComponent() {
   const [showBlog, setShowBlog] = useState(true)
   return <div>
      <div className='d-flex justify-content-evenly flex-wrap mt-2'>
         <button className='btn btn-primary' onClick={() => { setShowBlog(true) }}>Manage Blog</button>
         <button className='btn btn-warning' onClick={() => { setShowBlog(false) }}>Add Blog</button>
      </div>
      {
         showBlog ? <>
            <ManageBlog />
         </> :
            <>
               <AddBlog />
            </>
      }
   </div>
}
