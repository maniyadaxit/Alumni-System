import React, { useContext, useEffect, useState } from 'react'
import ManageDiscussion from './ManageDiscussion'
import AddDiscussion from './AddDiscussion'
import AllContext from '../../Context/AllContext';

export default function DiscussionComponents() {
   const [showDiscussion, setShowDiscussion] = useState(true)
   const [expanded, setExpanded] = React.useState(false);

   const handleChange = (panel) => (event, isExpanded) => {
      console.log(isExpanded)
      setExpanded(isExpanded ? panel : false);
   };

   const Context = useContext(AllContext)
   const { AllDiscussion, allDiscussion } = Context

   useEffect(() => {
      AllDiscussion()
   }, [])


   return (
      <>
         {/* <div className='d-flex justify-content-evenly flex-wrap mt-2'>
            <button className='btn btn-primary' onClick={() => { setShowDiscussion(true) }}>Manage Discussion</button>
            {/* <button className='btn btn-warning' onClick={() => { setShowDiscussion(false) }}>Add Discussion</button> 
         </div> */}
         <h3 className="text-center">Manage Discussions</h3>
         <div className="container mt-5 d-flex justify-content-center flex-wrap" style={{ width: "100%" }}>

            {allDiscussion.map((value, index) => {
               return <ManageDiscussion value={value} key={value._id} index={index} expanded={expanded} handleChange={handleChange} setExpanded={setExpanded} />
            })}

         </div>
      </>
   )
}
