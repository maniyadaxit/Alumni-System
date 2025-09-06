
import React, { useContext, useEffect, useState } from 'react'
import AllContext from '../../Context/AllContext'
import AddNotice from './AddNotice'
import Managesnotice from './Managesnotice'

import './Notice.css'

export default function NoticeComponents() {
   const [showNotice, setshowNotice] = useState(true)
   const Context = useContext(AllContext)
   const { AllNotice, allNotice, progress } = Context

   useEffect(() => {
      AllNotice()
   }, [])


   return (
      <>
         {
            progress === 100 && <div>
               <div>
                  <div className='d-flex justify-content-evenly flex-wrap mt-2'>
                     <button className='btn btn-primary' onClick={() => { setshowNotice(true) }}>Manages Notice</button>
                     <button className='btn btn-warning' onClick={() => { setshowNotice(false) }}>Add Notice</button>
                  </div>
               </div>

               <div className="d-flex justify-content-evenly flex-wrap mt-5">
               {
                  showNotice && allNotice.map((value, index) => {
                     return <Managesnotice value={value} key={value._id} index={index} />
                  })
               }
               </div>
               {
                  !showNotice && <AddNotice setshowNotice={setshowNotice} />
               }
            </div>
         }
      </>


   )
}
