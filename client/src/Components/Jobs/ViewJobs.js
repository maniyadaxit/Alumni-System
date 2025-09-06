import React, { useContext } from 'react';
import AllContext from '../../context/AllContext';
import Job from './Job';


export default function ViewJob() {
  const context = useContext(AllContext);
  const { alljob } = context
  return <div className='py-3' >
    {
      
      alljob.map((value)=>{
       return  <Job key={value._id} value={value} />
      })

    }
  </div>;
}
