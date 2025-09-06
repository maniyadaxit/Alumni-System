import React, { useContext, useEffect, useState } from 'react'
import { useHistory } from 'react-router-dom'
import AllContext from '../../context/AllContext'
import "../News/detailnews.css"
import Fade from 'react-reveal/Fade';
import {format} from 'timeago.js'
function DetailEvent(props) {

   const history = useHistory()
   const context = useContext(AllContext)
   const { detail_Event, detailEvent,eventjoin,userdetail } = context
   const eventdate = new Date(detailEvent.eventdate)
   const [disable, setdisable] = useState(false);
   const date = new Date()
   const handleChange = () =>{
      eventjoin(detailEvent._id,userdetail._id,userdetail.fname,userdetail.lname,userdetail.erno,detailEvent.eventtitle)
      setdisable(true)
      
   }
   // console.log(`${eventdate.getDate()}-${eventdate.getMonth()+1}-${eventdate.getFullYear()}`)
   // console.log(`${date.getDate()}-${date.getMonth()+1}-${date.getFullYear()}`)
   useEffect(() => {
      detail_Event(props.match.params.id)
      if(localStorage.getItem(props.match.params.id) === props.match.params.id)
      {
         setdisable(true)
      }
      // eslint-disable-next-line
   }, [])

   return (
      <Fade >
      <div className="modal-dialog font " role="document" >
         <div className="modal-content">
            <div className="modal-header ">
               <h5 className="modal-title heading">{detailEvent.eventtitle}</h5>
            </div>
            <div className="modal-body detaildiv" >
               <div>{detailEvent.image !== undefined ? <img className='detailimage' src={`http://localhost:8000/public/images/events/${detailEvent.image}`} alt="not available" /> : ""}</div>
               <div className='text-left' style={{ overflowWrap: "anywhere" }}>
                  <h1 className='text-justify' style={{ display: "inline-block", margin: "15px 0px", textIndent: "50px", letterSpacing: "2px", color: "#251f1f" }}>{detailEvent.eventtitle}</h1>

                  <pre className='text-justify' style={{ fontSize: "18px", letterSpacing: "1px", color: "#5e5a5a" }}>
                     {detailEvent.description}
                  </pre>

                  <div><span style={{ fontSize: "16px", letterSpacing: "1px", color: "#5e5a5a" }}>event last Date :{format(detailEvent.createdAt)}</span></div>
                  <div>
                     <span style={{ fontSize: "16px", letterSpacing: "1px", color: "#5e5a5a" }}>Author Name <b style={{ display: "inline-block" }}>{detailEvent.username}</b> </span>
                     <br />
                     <span style={{ fontSize: "16px", letterSpacing: "1px", color: "#5e5a5a" }}>Email : <b style={{ display: "inline-block" }}>{detailEvent.useremail}</b> </span>

                  </div>
                  <div>
                     <span style={{ fontSize: "16px", letterSpacing: "1px", color: "#5e5a5a" }}>User Image : </span>{detailEvent.userimage !== undefined ? <img src={`http://localhost:8000/public/images/user/${detailEvent.userimage}`} alt="not found" style={{ width: "70px", height: "64px", borderRadius: "100%" }} /> : ""}
                  </div>
               </div>

            </div>
            <div className="modal-footer">
               <div className='text-left p-2'>
                  {
                     `${date.getDate()}-${date.getMonth()+1}-${date.getFullYear()}` <= `${eventdate.getDate()}-${eventdate.getMonth()+1}-${eventdate.getFullYear()}` && detailEvent.status==='active' && <button type="button" className="btn btn-secondary bg-warning text-dark" onClick={handleChange} data-dismiss="modal" disabled={disable === true && true} >{disable === false ? "Join Event" : "Joined"}</button>
                  }
                  {
                     `${date.getDate()}-${date.getMonth()+1}-${date.getFullYear()}` > `${eventdate.getDate()}-${eventdate.getMonth()+1}-${eventdate.getFullYear()}` && detailEvent.status==='active' && <button type="button" className="btn btn-secondary bg-warning text-dark" onClick={() => history.push("/event")} data-dismiss="modal" disabled>Expired</button>
                  }
               </div>
               <button type="button" className="btn btn-secondary text-light  ml-auto p-2" style={{ backgroundColor: "#1d2a57" }}  onClick={() => history.push("/event")} data-dismiss="modal">Back</button>
            </div>
         </div>
      </div>
      </Fade>
   )
}

export default DetailEvent
