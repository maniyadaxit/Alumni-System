import { Button } from '@mui/material';
import React, { useContext } from 'react';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import CloseIcon from '@mui/icons-material/Close';
import { Link } from 'react-router-dom';
import AllContext from '../../Context/AllContext';

export default function ManageJob(props) {
   const Context = useContext(AllContext)
   const {deleteJobById} = Context
   const { value } = props
   return <div>
      <div className="card text-dark  mb-3 mx-2 dashboard p-3" style={{ borderRadius: "20px", backgroundColor: "#d8e0e982" }}>
         <img src={`http://localhost:8000/public/images/jobs/${value.jobimage}`} alt="" style={{height:"31vh"}} />
         <hr />
         <div className="pt-2 pb-3">
            <p><b className='detailField'>JobTitle : </b><span className='detail'>{value.jobtitle}</span></p>
            <p><b className='detailField'>JobDescription : </b><span className='detail'>{value.jobdescription}</span></p>
            <div className="d-flex flex-wrap justify-content-evenly">
               <Link to={`Jobs/detailJob/${value._id}`} style={{textDecoration:"none"}}>
                  <Button className="bg-white mx-1 p-2" variant="outlined" startIcon={<RemoveRedEyeIcon />}>
                     Show
                  </Button>
               </Link>
               <Button onClick={()=>deleteJobById(value._id)}   className="bg-white mx-1 p-2" variant="outlined" endIcon={< CloseIcon />}>
                  Delete
               </Button>
            </div>
         </div>
      </div>
   </div>;
}
