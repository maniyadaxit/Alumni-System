import { Button } from '@mui/material';
import React, { useContext } from 'react';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import CloseIcon from '@mui/icons-material/Close';
import { getValue } from '@testing-library/user-event/dist/utils';
import { Link } from 'react-router-dom';
import AllContext from '../../Context/AllContext'

export default function AllEvents(props) {
   const {value} = props
   const Context = useContext(AllContext)
   const {deleteEventById} = Context

   return <div>
      <div className="card text-dark  mb-3 mx-2 dashboard p-3" style={{ borderRadius: "20px", backgroundColor: "#d8e0e982" }}>
         <img src={`http://localhost:8000/public/images/events/${value.image}`} alt="" style={{height:"31vh"}} />
         <hr />
         <div className="pt-2 pb-3">
            <p><b className='detailField'>Event Title : </b><span className='detail'>{value.eventtitle.slice(0,150)}</span></p>
            <p><span className='detail'> {value.description.slice(0,150)}</span></p>
            <div className="d-flex flex-wrap justify-content-evenly">
            <Link role="button" to={`/Events/detailEvents/${value._id}`} style={{textDecoration:"none"}}>
               <Button className="bg-white mx-1 p-2" variant="outlined" startIcon={<RemoveRedEyeIcon />}>
                  Show
               </Button>
            </Link>
               <Button onClick={()=>deleteEventById(value._id)} className="bg-white mx-1 p-2" variant="outlined" endIcon={< CloseIcon />}>
                  Delete
               </Button>
            </div>
         </div>
      </div>
   </div>;
}
