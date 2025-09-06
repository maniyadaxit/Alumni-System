import React, { useContext, useEffect, useState } from 'react'
import AllContext from '../../Context/AllContext';
import AddPoll from './AddPoll';
import ManagePoll from './ManagePoll';

export default function PollComponent() {
   const Context = useContext(AllContext)
   const {AllPoll,allPoll} = Context
   const [showPoll, setShowPoll] = useState(true);
   const [expanded, setExpanded] = React.useState(false);

   const handleChange = (panel) => (event, isExpanded) => {
      console.log(isExpanded)
      setExpanded(isExpanded ? panel : false);
   };
 
   useEffect(() => {
      AllPoll()
   }, [])
   return (
      <div  style={{width:"100%"}}>
         <div className='d-flex justify-content-evenly flex-wrap mt-2'>
            <button className='btn btn-primary' onClick={() => { setShowPoll(true) }}>Manage Poll</button>
            <button className='btn btn-warning' onClick={() => { setShowPoll(false) }}>Add Poll</button>
         </div>
         {
            showPoll ? <>
               <h3 className='text-center my-5 text-secondary'>Manage Poll</h3>
               <div className='mt-5 d-flex flex-wrap justify-content-evenly' style={{width:"100%"}}>
                  {
                     allPoll.map((value,index)=>{
                        return  <ManagePoll value={value} key={value._id} index={index} expanded={expanded} handleChange={handleChange} setExpanded={setExpanded}/>
                     })
                  }
               </div>
            </> : <>
               <h3 className='text-center my-5 text-secondary'>Add Poll</h3>
               <div className='mt-5'>
                  <AddPoll setShowPoll={setShowPoll} />
               </div>
            </>
         }
      </div>
   )
}
