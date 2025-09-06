import React, { useContext } from 'react'
import AllContext from '../../context/AllContext'
import ViewEvent from './ViewEvent'

// import { Link } from 'react-router-dom'

function Viewevents() {

   const context = useContext(AllContext)
   const { event } = context

   return (
      <>
         <div className='text-center'>
            <h3 className='d-inline-block text-warning' >---------Events---------</h3>
         </div>
         <div className='d-flex justify-content-around align-item-center flex-wrap mt-3'>
            {
               event.length !== 0 ? event.map((value) =>{
                  return value.status === 'active' && <ViewEvent value={value} key={value._id}  />

               }): <h1>Event are not available</h1>
            }
         </div>
         <div className='text-center'>
            <h3 className='d-inline-block text-warning' >---------Upcoming Events---------</h3>
         </div>
         <div className='d-flex justify-content-around align-item-center flex-wrap mt-3'>
            {
               event.length !== 0 ? event.map((value) => {
                  return value.status === 'in-active' && <ViewEvent value={value} key={value._id} />

               }): <h1>Event are not available</h1>
            }
         </div>

      </>
   )
}

export default Viewevents
