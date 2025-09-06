import React, { useContext, useEffect } from 'react';
import { useState } from 'react';
import AllContext from '../../Context/AllContext';
import AddJob from './AddJob';
import ManageJob from './ManageJob';

export default function JobComponent() {
  const Context = useContext(AllContext)
  const {AllJob,allJob,progress} = Context  
  const [showJob, setShowJob] = useState(true);
  useEffect(() => {
    AllJob()
  }, [])
  
  return <>
    {
      progress === 100 && <div>
      <div className='d-flex justify-content-evenly flex-wrap mt-2'>
       <button  className='btn btn-primary' onClick={() => { setShowJob(true) }}>Manage Job</button>
       <button  className='btn btn-warning' onClick={() => { setShowJob(false) }}>Add Job</button>
     </div>
     {
       showJob ? <>
           <h3 className='text-center my-5 text-secondary'>Manage Job</h3>
         <div className='mt-5 d-flex flex-wrap justify-content-evenly'>
           {
             allJob.map((value, index)=>{
               return <ManageJob value={value} key={index} />
             })
           }
         </div>
       </> : <>
           <h3 className='text-center my-5 text-secondary'>Add Job</h3>
         <div className='mt-5'>
           <AddJob setShowJob={setShowJob}/>
         </div>
       </>
     }
   </div>
    }
  </>
}
