import { Button } from '@mui/material';
import React, { useContext } from 'react';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import CloseIcon from '@mui/icons-material/Close';
import { Link } from 'react-router-dom';
import CheckIcon from '@mui/icons-material/Check';
import AllContext from '../../Context/AllContext';

export default function ManageEvents(props) {

   const {value} = props
   const Context = useContext(AllContext)
   const {updateEventById,deleteEventById} = Context

   return <div>
      <div className="card text-dark  mb-3 mx-2 dashboard p-3" style={{ borderRadius: "20px", width: '354px', backgroundColor: "#d8e0e982"}}>
         <img src={`http://localhost:8000/public/images/events/${value.image}`} alt="" style={{height:'31vh'}} />
         <hr />
         <div className="pt-2 pb-3">
            <p><b className='detailField'>Event Title : </b><span className='detail'>{value.eventtitle.slice(0,20)}...</span></p>
            <p><span className='detail'> {value.description.slice(0,150)}...</span></p>
            <p><b className='detailField'>Status : </b><span className='detail'>Pending...🕡</span></p>

            <div className="d-flex flex-wrap justify-content-evenly">
               
            <Link to={`/Events/detailEvents/${value._id}`} style={{textDecoration:"none"}}>
               <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" startIcon={<RemoveRedEyeIcon />}>
                  Show
               </Button>
            </Link>
               <Link to="/Events" onClick={()=>updateEventById(value._id)} style={{textDecoration:"none"}}>
                  <Button  className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={< CheckIcon />}>
                     Accept
                  </Button>
               </Link>
               <Link to="/Events"  role="button" onClick={() => deleteEventById(value._id)} style={{textDecoration:"none"}}>
                  <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={< CloseIcon />}>
                     Reject
                  </Button>
               </Link>
            </div>
         </div>
      </div>
   </div>;
}
