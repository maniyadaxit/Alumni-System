import React, { useContext, useEffect } from 'react'
import AllContext from '../../Context/AllContext'
import Contect from './Contect'

export default function ConteactComponent() {
   const Context = useContext(AllContext)
   const { allContect, AllContect, progress } = Context

   useEffect(() => {
      AllContect()
   }, [])


   return (
      <>
         {
            progress === 100 && <div className='d-flex justify-content-evenly flex-wrap ' style={{ margin: "auto" }} >
               {
                  allContect.map((value,index) => {
                     return <Contect value={value} index={index} key={value._id} />
                  })
               }
            </div>

         }
      </>
   )
}
