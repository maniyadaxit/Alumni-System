import { Button } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import CheckIcon from '@mui/icons-material/Check';
import { useContext, useEffect } from 'react';
import AllContext from '../../Context/AllContext';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import * as XLSX from 'xlsx';

export default function ShowEvents(props) {

  const Context = useContext(AllContext)
  const { FindEventById, detailEvent, deleteEventById,updateEventById,eventJoin,pdfData} = Context

  const downloadExcel = () => {
    const workSheet = XLSX.utils.json_to_sheet(pdfData)
    const workBook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workBook, workSheet, "eventjoin")
    // buffer
    let buf = XLSX.write(workBook, { bookType: "xlsx", type: "buffer" })
    // binary string
    XLSX.write(workBook, { bookType: "xlsx", type: "buffer" })
    // download
    XLSX.writeFile(workBook, "eventjoin.xlsx")

 }

  useEffect(() => {
    FindEventById(props.match.params.id)
    eventJoin(props.match.params.id)
  }, [])
// console.log(pdfData)
  return (
    <>
      <div className='mainDiv mb-5 d-flex justify-content-center'>
        <div className="boxdiv">
          <div className='text-center'>
            <img className='mb-3' src={`http://localhost:8000/public/images/events/${detailEvent.image}`} alt="error" />
          </div>
          <hr />
          <div className='' >
            <p><b className='detailField'>Event Title : </b><span className='detail'>{`${detailEvent.eventtitle}`}</span></p>
            <p><b className='detailField'>Event Description : </b><span className='detail'>{detailEvent.description}</span></p>
            <p><b className='detailField' >Country : </b><span className='detail'>{detailEvent.country}</span></p>
            <p><b className='detailField' >State : </b><span className='detail'>{detailEvent.state}</span></p>
            <p><b className='detailField' >City : </b><span className='detail'>{detailEvent.city}</span></p>
            <p><b className='detailField' >Last Date : </b><span className='detail'>{detailEvent.eventdate}</span></p>
            <p><b className='detailField' >Student Name : </b><span className='detail'>{detailEvent.username}</span></p>
            <p><b className='detailField' >Student Email : </b><span className='detail'>{detailEvent.useremail}</span></p>
            <p><b className='detailField' >Status : </b><span className='detail'>{detailEvent.status}</span></p>

            <div className='pb-3'>
              <Link to="/Events" style={{ textDecoration: "none" }}>
                <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" startIcon={< ArrowBackIcon />}>
                  Back
                </Button>
              </Link>
              <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" onClick={()=>downloadExcel()} >
                  Event Join
                </Button>
              <Link to={`/Events/detailUser/${detailEvent.user}`} style={{ textDecoration: "none" }}>
                <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" startIcon={< AccessibilityNewIcon />}>
                  User Detail
                </Button>
              </Link>
              {
                detailEvent.status === "active" ? <Link to="/Events" style={{ textDecoration: "none" }}>
                  <Button onClick={() => deleteEventById(detailEvent._id)} className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={< CloseIcon />}>
                    Delete
                  </Button>
                </Link> : <>
                  <Link to="/Events" onClick={()=>updateEventById(detailEvent._id)}  style={{ textDecoration: "none" }}>
                    <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={< CheckIcon />}>
                      Accept
                    </Button>
                  </Link>
                  <Link to="/Events" role="button" onClick={() => deleteEventById(detailEvent._id)} style={{ textDecoration: "none" }}>
                    <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={< CloseIcon />}>
                      Reject
                    </Button>
                  </Link>
                </>
              }
            </div>

          </div>
        </div>
      </div>
    </>
  )
}
