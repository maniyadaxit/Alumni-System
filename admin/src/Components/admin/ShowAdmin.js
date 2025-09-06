import { Button } from '@mui/material'
import React, { useContext, useEffect } from 'react'
import './showAdmin.css'
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import AllContext from '../../Context/AllContext';

export default function ShowAdmin(props) {

  const Context = useContext(AllContext)
  const { FindByAdminUsingId, detailAdmin, deleteAdmin,progress } = Context



  useEffect(() => {
    // console.log(props.match.params.id)
    FindByAdminUsingId(props.match.params.id)
    // eslint-disable-next-line
  }, [])

  return (
    <>
      {progress === 100 && <div className='mainDiv mb-5 d-flex justify-content-center'>
        <div className="boxdiv">
          <div className='text-center'>
            <img className='mb-3'  src={`http://localhost:8000/public/images/user/${detailAdmin.image}`}  alt="error" />
          </div>
          <hr />
          <div className='' >
            <p><b className='detailField'>FullName : </b><span className='detail'>{detailAdmin.fullname}</span></p>
            <p><b className='detailField'>Email : </b><span className='detail'>{detailAdmin.email}</span></p>
            {/* <p><b></b><span></span></p> */}
            <Link to="/Addadmin" style={{ textDecoration: "none" }}>
              <Button className="bg-white mx-1 mb-4 p-2" variant="outlined" startIcon={< ArrowBackIcon />}>
                Back
              </Button>
            </Link>
            <Link to="/AddAdmin" style={{ textDecoration: "none" }}>
              <Button onClick={() => deleteAdmin(detailAdmin._id)} className="bg-white mx-1 mb-4 p-2" variant="outlined" endIcon={< CloseIcon />}>
                Delete
              </Button>
            </Link>

          </div>
        </div>
      </div>
      }
    </>
  )
}
