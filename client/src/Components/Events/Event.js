import React, { useContext, useEffect } from 'react'
import AllContext from '../../context/AllContext'

import AddEvents from './AddEvents'
import Viewevents from './Viewevents'

function Event() {
   const Context = useContext(AllContext)
  const  {view_All_Event} = Context
  useEffect(() => {
   view_All_Event()
  }, [])
  
   return (
      <div className='newsbox' style={{ minHeight: "100vh", height: "auto" }}>

         <AddEvents />
         <Viewevents />

      </div>
   )
}

export default Event
