import React, { useContext, useEffect } from 'react';
import { useState } from 'react';
import AllContext from '../../Context/AllContext';
import AddEvents from './AddEvents';
import AllEvents from './AllEvents';
import ManageEvents from './ManageEvents'

export default function EventComponents() {
  const [showEvent, setShowEvent] = useState("allevent");
  const Context = useContext(AllContext)
  const {AllEvent,allEvents,progress} = Context
  useEffect(() => {
    AllEvent()
  }, [])
  
  return <>{
    progress === 100 && <div>
    <div className='d-flex justify-content-evenly flex-wrap mt-2'>
      <button className='btn btn-primary mt-1' onClick={() => { setShowEvent("allevent"); AllEvent() }}>All Event</button>
      <button className='btn btn-warning mt-1' onClick={() => { setShowEvent("manageevent"); AllEvent() }}>Manage Event</button>
      <button className='btn btn-primary mt-1' onClick={() => { setShowEvent("addevent"); AllEvent() }}>Add Event</button>
     
    </div>
    {
      showEvent === "allevent" ? <>
        <h3 className='text-center my-5 text-secondary'>All Event</h3>
        <div className='mt-5 d-flex flex-wrap justify-content-evenly'>
          {
            allEvents.map((value)=>{
              return value.status === "active" && <AllEvents key={value._id} value={value}/> 
            })
          }
          
        </div>
      </> : showEvent === "manageevent" ? <>
        <h3 className='text-center my-5 text-secondary'>Manage Event</h3>
        <div className='mt-5 d-flex flex-wrap justify-content-evenly'>
        {
            allEvents.map((value)=>{
              return value.status === "in-active" && <ManageEvents key={value._id} value={value} />
            })
          }
          
        </div>
      </> : <>
        <h3 className='text-center my-5 text-secondary'>Add Event</h3>
        <div className='mt-5'>
          <AddEvents setShowEvent={setShowEvent} />
        </div>
      </>
    }
  </div>
  }
  </>
}
