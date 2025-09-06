import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import AllContext from '../../Context/AllContext';
import "./dashboard.css"

const host = "http://localhost:8000"

export default function Dashboard() {

  const Context = useContext(AllContext)
  const { allUser, Alluser, allJob, allNews, allEvents } = Context
  const [acceptUser, setAcceptUser] = useState(0)
  const [paddingUser, setPaddingUser] = useState(0)
  const [paddingEvent, setPaddingEvent] = useState(0)
  const [acceptEvent, setAcceptEvent] = useState(0)
  const [acceptFAQ, setAcceptFAQ] = useState(0)
  const [paddingFAQ, setPaddingFAQ] = useState(0)

  // const [allJob, setAllJob] = useState(0) 
  useEffect(() => {
    const paddingUser = async () => {
      const result = await axios.get(`${host}/paddingUser`)
      setPaddingUser(result.data)
    }
    const acceptUser = async () => {
      const result = await axios.get(`${host}/acceptUser`)
      setAcceptUser(result.data)
    }
    const PaddingEvent = async () => {
      const result = await axios.get(`${host}/event/paddingEvent`)
      setPaddingEvent(result.data)
    }
    const AcceptEvent = async () => {
      const result = await axios.get(`${host}/event/acceptEvent`)
      setAcceptEvent(result.data)
    }
    const PaddingFAQ = async () => {
      const result = await axios.get(`${host}/FAQ/paddingEvent`)
      setPaddingFAQ(result.data)
    }
    const AcceptFAQ = async () => {
      const result = await axios.get(`${host}/FAQ/acceptEvent`)
      setAcceptFAQ(result.data)
    }
    AcceptFAQ()
    PaddingFAQ()
    AcceptEvent()
    PaddingEvent()
    paddingUser()
    acceptUser()
  }, [])


  return <div className='d-flex flex-wrap justify-content-evenly'>
    {/* student */}
    <div className={`card text-light bg-dark mb-3 mx-5 dashboard p-3`} style={{ borderRadius: "20px" }}>
      <h5 className="pt-3 text-center ">Student</h5>
      <hr />
      <div className="pt-2 pb-3">
        <p className="card-text"><span>Peanding Request :  <span className='mx-3 h4 '>{paddingUser}</span> </span><i className=' mx-1 far fa fa-exclamation-circle fa-2x'></i></p>
        <p className="card-text"><span>Accept Request : <span className='mx-3 h4 '>{acceptUser} </span> </span><i className='text-success mx-1 accepted fas fa-check-circle fa-2x'></i></p>
        <p className="card-text"><span>All Request :  <span className='mx-3 h4 '>{paddingUser + acceptUser}</span> </span><i className='mx-1 all far fa-folder-open fa-2x'></i></p>
      </div>
    </div>
    {/* event */}
    <div className={`card text-dark bg-light mb-3 mx-5 dashboard p-3`} style={{ borderRadius: "20px" }}>
      <h5 className="pt-3 text-center ">Event</h5>
      <hr />
      <div className="pt-2 pb-3">
        <p className="card-text"><span>Peanding Request :  <span className='mx-3 h4 '>{paddingEvent}</span> </span><i className=' mx-1 far fa fa-exclamation-circle fa-2x'></i></p>
        <p className="card-text"><span>Accept Request : <span className='mx-3 h4 '>{acceptEvent} </span> </span><i className='text-success mx-1 accepted fas fa-check-circle fa-2x'></i></p>
        <p className="card-text"><span>All Request :  <span className='mx-3 h4 '>{paddingUser + acceptUser+1}</span> </span><i className='mx-1 all far fa-folder-open fa-2x'></i></p>
      </div>
    </div>
    {/* news */}
    <div className={`card text-dark bg-warning mb-3 mx-5 dashboard p-3`} style={{ borderRadius: "20px" }}>
      <h5 className="pt-3 text-center ">News</h5>
      <hr />
      <div className="pt-2 pb-3">
        <p className="card-text"><span>All News :  <span className='mx-3 h4 '>{allNews.length}</span> </span><i className='mx-1 all far fa-folder-open fa-2x'></i></p>
      </div>
    </div>
    {/* job */}
    <div className={`card text-white bg-primary mb-3 mx-5 dashboard p-3`} style={{ borderRadius: "20px" }}>
      <h5 className="pt-3 text-center ">Job</h5>
      <hr />
      <div className="pt-2 pb-3">
        <p className="card-text"><span>All Job :  <span className='mx-3 h4 '>{allJob.length}</span> </span><i className='mx-1 all far fa-folder-open fa-2x'></i></p>
      </div>
    </div>
    {/* faq */}
    <div className={`card text-light bg-danger mb-3 mx-5 dashboard p-3`} style={{ borderRadius: "20px" }}>
      <h5 className="pt-3 text-center ">FAQ</h5>
      <hr />
      <div className="pt-2 pb-3">
        <p className="card-text"><span>Peanding Request :  <span className='mx-3 h4 '>{paddingFAQ}</span> </span><i className=' mx-1 far fa fa-exclamation-circle fa-2x'></i></p>
        <p className="card-text"><span>Accept Request : <span className='mx-3 h4 '>{acceptFAQ} </span> </span><i className='text-success mx-1 accepted fas fa-check-circle fa-2x'></i></p>
        <p className="card-text"><span>All FAQ :  <span className='mx-3 h4 '>{paddingFAQ + acceptFAQ}</span> </span><i className='mx-1 all far fa-folder-open fa-2x'></i></p>
      </div>
    </div>
  </div>
}
