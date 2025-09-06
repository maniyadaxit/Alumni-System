import { Button } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import CheckIcon from '@mui/icons-material/Check';
import { useContext, useEffect } from 'react';
import AllContext from '../../Context/AllContext';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';

export default function ShowJob(props) {

  const Context = useContext(AllContext)
  const { FindJobById, detailJob,deleteJobById } = Context

  // console.log(detailJob)

  useEffect(() => {
    FindJobById(props.match.params.id)
  }, [])

  return (
    <>
      <div className='mainDiv mb-5 d-flex justify-content-center'>
        <div className="boxdiv">
          <div className='text-center'>
            <img className='mb-3'  src={`http://localhost:8000/public/images/jobs/${detailJob.jobimage}`}  alt="error" />
          </div>
          <hr />
          <div className='' >
            <p><b className='detailField'>JobTitle : </b><span className='detail'>{`${detailJob.jobtitle}`}</span></p>
            <p><b className='detailField'>jobDescription : </b><span className='detail'>{detailJob.jobdescription}</span></p>
            <p><b className='detailField' >JobDesignation : </b><span className='detail'>{detailJob.jobdesignation}</span></p>
            <p><b className='detailField' >Country : </b><span className='detail'>{detailJob.country}</span></p>
            <p><b className='detailField' >State : </b><span className='detail'>{detailJob.state}</span></p>
            <p><b className='detailField' >City : </b><span className='detail'>{detailJob.city}</span></p>
            <p><b className='detailField' >Last Date : </b><span className='detail'>{detailJob.lastdate}</span></p>

            <div className='pb-3'>
              <Link to="/Jobs" style={{ textDecoration: "none" }}>
                <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" startIcon={< ArrowBackIcon />}>
                  Back
                </Button>
              </Link>
              <Link to={`/Jobs/detailUser/${detailJob.user}`} style={{textDecoration:"none"}}>
                <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" startIcon={< AccessibilityNewIcon />}>
                  User Detail
                </Button>
              </Link>
              <Link to="/Jobs" style={{textDecoration:"none"}}>
              <Button onClick={()=>deleteJobById(detailJob._id)} className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={< CloseIcon />}>
                Delete
              </Button>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}
