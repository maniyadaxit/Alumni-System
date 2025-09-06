import { Button } from '@mui/material';
import React, { useContext, useState } from 'react';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import CloseIcon from '@mui/icons-material/Close';
import { Link } from 'react-router-dom';
import AllContext from '../../Context/AllContext';
import BlockIcon from '@mui/icons-material/Block';

export default function AllUser(props) {
   const { value } = props
   const Context = useContext(AllContext)
   const {deleteUser,blockUser} = Context
const [ban, setban] = useState(value.ban)
   return <>
      <div className="card text-dark  mb-3 mx-2 dashboard p-3" style={{ borderRadius: "20px", backgroundColor: "#d8e0e982" }}>
         <img src={`http://localhost:8000/public/images/user/${value.image}`} alt="" style={{height:"31vh"}} />
         <hr />
         <div className="pt-2 pb-3">
            <p><b className='detailField'>Name : </b><span className='detail'>{`${value.fname} ${value.lname}`} </span></p>
            <p><b className='detailField'>Erno : </b><span className='detail'>{`${value.erno}`} </span></p>
            <p><b className='detailField'>Pno : </b><span className='detail'>{`${value.pno}`}</span></p>
            <p><b className='detailField'>Email : </b><span className='detail'>{`${value.email}`}</span></p>
            <div className="d-flex flex-wrap justify-content-evenly">
               <Link to={`User/detailUser/${value._id}`} style={{textDecoration:"none"}}>
                  <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" startIcon={<RemoveRedEyeIcon />}>
                     Show
                  </Button>
               </Link>
               <Button className="bg-white mx-1 p-2 mt-2" onClick={()=>deleteUser(value._id)} variant="outlined" endIcon={< CloseIcon />}>
                  Delete
               </Button>
               <Button className="bg-white mx-1 p-2 mt-2" onClick={()=>{setban(!ban);blockUser(!ban,value._id);}} variant="outlined" endIcon={< BlockIcon />}>
                  {ban ? "Unblock" : "Block" }
               </Button>
            </div>
         </div>
      </div>
   </>;
}
