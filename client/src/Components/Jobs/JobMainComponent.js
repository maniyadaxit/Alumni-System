import React,{useContext,useEffect} from 'react';
import AllContext from '../../context/AllContext';
import AddJob from './AddJob';
import ViewJobs from './ViewJobs';

export default function JobMainComponent() {

  const Context = useContext(AllContext)
  const {allJob} = Context
  useEffect(() => {
    allJob()
  }, [])
  
  
  return <div className='newsbox' style={{ minHeight: "100vh", height: "auto",boxSizing:"border-box"}} >
     <AddJob />
     <ViewJobs/>
  </div>;
}

