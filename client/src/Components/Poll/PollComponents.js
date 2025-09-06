import React, { useEffect } from 'react'
import { useContext } from 'react'
import AllContext from '../../context/AllContext'
import Poll from './Poll'
import '../../index.css'

export default function PollComponents() {
   const Context = useContext(AllContext)
   const { allPoll, AllPoll } = Context
   useEffect(() => {
      AllPoll()
   }, [])


   const [expanded, setExpanded] = React.useState(false);

   const handleChange = (panel) => (event, isExpanded) => {
      setExpanded(isExpanded ? panel : false);
   };
 

   return (
      <div className='container d-flex justify-content-center flex-wrap poll' style={{ minHeight: "70vh",marginTop:"30px",width:"100%" }} >
      
               {
                  allPoll.length > 0 ? allPoll.map((value, index) => {
                     return <Poll value={value} key={value._id} index={index} expanded={expanded} handleChange={handleChange} />
                  }) : <h3 className="mt-5">Poll are not available...!</h3>
               }
          

      </div>
   )
}
