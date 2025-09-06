import { Button } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import CheckIcon from '@mui/icons-material/Check';
import { useContext, useEffect } from 'react';
import AllContext from '../../Context/AllContext';

export default function ShowUser(props) {

  const Context = useContext(AllContext)
  const { FindUserById, detailUser, deleteUser ,updateUserState,progress} = Context
  const date = new Date(detailUser.passyear)
  // console.log(date.getFullYear())  

  useEffect(() => {
    FindUserById(props.match.params.id)
  }, [])

  return (
    <>
    {
      progress === 100 &&
    
      <div className='mainDiv mb-5 d-flex justify-content-center'>
        <div className="boxdiv">
          <div className='text-center'>
            <img className='mb-3' src={`http://localhost:8000/public/images/user/${detailUser.image}`} alt="error"  style={{height:"64vh"}} />
          </div>
          <hr />
          <div className='' >
            <p><b className='detailField'>FullName : </b><span className='detail'>{`${detailUser.fname} ${detailUser.lname}`}</span></p>
            <p><b className='detailField'>Email : </b><span className='detail'>{detailUser.email}</span></p>
            <p><b className='detailField' >Erno : </b><span className='detail'>{detailUser.erno}</span></p>
            <p><b className='detailField' >Pno : </b><span className='detail'>{detailUser.pno}</span></p>
            <p><b className='detailField' >Gender : </b><span className='detail'>{detailUser.gender}</span></p>
            <p><b className='detailField' >PassYear : </b><span className='detail'>{date.getFullYear()}</span></p>
            <p><b className='detailField' >Depertment : </b><span className='detail'>{detailUser.depertment}</span></p>
            <p><b className='detailField' >Status : </b><span className='detail'>{detailUser.status==="active" ? "active" : "Pending...🕡"}</span></p>
            <div className='pb-3'>
              <Link to="/User" style={{ textDecoration: "none" }}>
                <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" startIcon={< ArrowBackIcon />}>
                  Back
                </Button>
              </Link>
              {
                detailUser.status === "active" ? <><Link to="/User" style={{ textDecoration: "none" }}>
                  <Button onClick={() => deleteUser(detailUser._id)} className="bg-white  mx-1 p-2 mt-2" variant="outlined" endIcon={< CloseIcon />}>
                    Delete
                  </Button>
                </Link></> : <>
                 <Link to="/User" style={{textDecoration:"none"}} >
                 <Button className="bg-white mx-1 p-2 mt-2" onClick = {()=>updateUserState(detailUser._id)} variant="outlined" endIcon={< CheckIcon />}>
                    Accept
                  </Button>
                 </Link>
                 <Link to="/User" style={{textDecoration:"none"}}>
                 <Button onClick={() => deleteUser(detailUser._id)} className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={< CloseIcon />}>
                    Reject
                  </Button>
                 </Link>
                </>
              }
            </div>

          </div>
        </div>
      </div>}
    </>
  )
}
