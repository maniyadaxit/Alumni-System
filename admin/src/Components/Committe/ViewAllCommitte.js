import { Button } from '@mui/material';
import React, { useContext } from 'react';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import CloseIcon from '@mui/icons-material/Close';
import AllContext from '../../Context/AllContext';

export default function ViewAllCommitte(props) {

  const {value} = props
  const Context = useContext(AllContext)
  const {DeleteCommitte} = Context

  return <>
      <div className="card text-dark  mb-3 mx-2 dashboard p-3" style={{ borderRadius: "20px",backgroundColor:"#d8e0e982" }}>
         <img src={`http://localhost:8000/public/images/committe/${value.image}`} alt="" style={{height:"31vh"}} />
         <hr />
         <div className="pt-2 pb-3">
            <p><b className='detailField'>TeacherName : </b><span  className='detail'>{value.teachername}</span></p>
            <p><b className='detailField'>Post : </b><span  className='detail'>{value.post}</span></p>
            <div className="d-flex flex-wrap justify-content-evenly">
            <Button onClick={()=>DeleteCommitte(value._id)} className="bg-white mx-1 p-2" variant="outlined" endIcon={< CloseIcon />}>
               Remove
            </Button>
            </div>
         </div>
      </div>
  </>;
}
