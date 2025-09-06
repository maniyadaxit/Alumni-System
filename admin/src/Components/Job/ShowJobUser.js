import { Button } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import CheckIcon from '@mui/icons-material/Check';
import { useContext, useEffect } from 'react';
import AllContext from '../../Context/AllContext';

export default function ShowJobUser(props) {

  const Context = useContext(AllContext)
  const { FindUserById, detailUser, deleteUser ,updateUserState,FindJobUserById} = Context



  useEffect(() => {
    FindJobUserById(props.match.params.id)
  }, [])

  return (
    <>
      <div className='mainDiv mb-5 d-flex justify-content-center'>
        <div className="boxdiv">
          <div className='text-center'>
            <img className='mb-3' src={`http://localhost:8000/public/images/user/${detailUser.image}`} alt="error" />
          </div>
          <hr />
          <div className='' >
            <p><b className='detailField'>FullName : </b><span className='detail'>{`${detailUser.fname === undefined ? detailUser.fullname : detailUser.fname + ' ' + detailUser.lname}`}</span></p>
            <p><b className='detailField'>Email : </b><span className='detail'>{detailUser.email}</span></p>
            {
              detailUser.erno && <p><b className='detailField' >Erno : </b><span className='detail'>{detailUser.erno}</span></p>
            }
           {
             detailUser.pno &&  <p><b className='detailField' >Pno : </b><span className='detail'>{detailUser.pno}</span></p>
           }
           {
             detailUser.gender && <p><b className='detailField' >Gender : </b><span className='detail'>{detailUser.gender}</span></p> 
           }
            {
              detailUser.depertment &&  <p><b className='detailField' >Depertment : </b><span className='detail'>{detailUser.depertment}</span></p>
            }
           <Link to="/Jobs" style={{ textDecoration: "none" }}>
                <Button className="bg-white mx-1 p-2 my-2" variant="outlined" startIcon={< ArrowBackIcon />}>
                  Back
                </Button>
              </Link>

          </div>
        </div>
      </div>
    </>
  )
}
