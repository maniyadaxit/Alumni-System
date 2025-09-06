import React, { useContext } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import CheckIcon from '@mui/icons-material/Check';
import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import AllContext from '../../Context/AllContext';

export default function ManageUser(props) {

   const { value } = props
   const Context = useContext(AllContext)
   const { updateUserState,deletePandingUser } = Context

   return <>
      <div className="card text-dark  mb-3 mx-2 dashboard p-3" style={{ borderRadius: "20px", width: '354px', backgroundColor: "#d8e0e982" }}>
      <img src={`http://localhost:8000/public/images/user/${value.image}`} alt="" style={{height:"31vh"}} />
         <hr />
         <div className="pt-2 pb-3">
            <p><b className='detailField'>Name : </b><span className='detail'>{`${value.fname} ${value.lname}`} </span></p>
            <p><b className='detailField'>Erno : </b><span className='detail'>{`${value.erno}`} </span></p>
            <p><b className='detailField'>Pno : </b><span className='detail'>{`${value.pno}`}</span></p>
            <p><b className='detailField'>Email : </b><span className='detail'>{`${value.email}`}</span></p>
            <p><b className='detailField'>Status : </b><span className='detail'>{`Pending...🕡`}</span></p>
            <div className="d-flex flex-wrap justify-content-evenly">
               <Link to={`User/detailUser/${value._id}`} style={{ textDecoration: "none" }} >
                  <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={<RemoveRedEyeIcon />}>
                     Show
                  </Button>
               </Link>
               <Link to="/User" style={{textDecoration:"none"}}>
                  <Button onClick={() => updateUserState(value._id)} className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={< CheckIcon />}>
                     Accept
                  </Button>
               </Link>
               <Link to="/User" style={{textDecoration:"none"}}>
                  <Button  onClick={()=>deletePandingUser(value._id)} className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={< CloseIcon />}>
                     Reject
                  </Button>
               </Link>
            </div>
         </div>
      </div>
   </>;
}
