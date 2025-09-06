import { Button } from '@mui/material';
import React, { useContext } from 'react';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import CloseIcon from '@mui/icons-material/Close';
import { Link } from 'react-router-dom';
import AllContext from '../../Context/AllContext'

export default function ViewAllAdmin(props) {
   const {value} = props
   const Context = useContext(AllContext)
   const  {deleteAdmin} = Context
   return <>
      <div className="card text-dark  mb-3 mx-2 dashboard p-3" style={{ borderRadius: "20px", backgroundColor: "#d8e0e982" }}>
         <img src={`http://localhost:8000/public/images/user/${value.image}`} alt="" style={{height:"23vh"}}/>
         <hr />
         <div className="pt-2 pb-3">
            <p><b className='detailField'>Name : </b><span className='detail'>{value.fullname}</span></p>
            <p><b className='detailField'>Email : </b><span className='detail'>{value.email}</span></p>
            <div className="d-flex flex-wrap justify-content-evenly">
               <Link to={`Addadmin/ShowAdmin/${value._id}`} style={{textDecoration:"none"}}>
                  <Button className="bg-white mx-1 p-2" variant="outlined" startIcon={<RemoveRedEyeIcon />}>
                     Show
                  </Button>
               </Link>
               <Button onClick ={()=>deleteAdmin(value._id)} className="bg-white mx-1 p-2" variant="outlined" endIcon={< CloseIcon />}>
                  Delete
               </Button>
            </div>
         </div>
      </div>
   </>;
}
