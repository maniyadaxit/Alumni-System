import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import AllContext from '../../context/AllContext'
import './textfield.css'
import Fade from 'react-reveal/Fade';
import {format} from 'timeago.js'

function ViewEvent(props) {
   const { value } = props
   const date = new Date(value.eventdate)
   const context = useContext(AllContext)
   const { detail_Event, progress } = context
   const onhandleClick = (id) => {
      detail_Event(id)
   }

   return (
      <>
         {
            progress === 100 && <Fade>
               <div className='m-5'>

                  <div className="card" style={{ width: "19rem", borderRadius: "10px",backgroundColor:"#f1f5f8" }}>
                     <span className="badge bg-info  newschannel" style={{ color: "white", fontSize: '14px' }}>{value.eventtitle}</span>
                     <div className='text-center'>
                        <img className="card-img-top eventimage" src={`http://localhost:8000/public/images/events/${value.image}`} alt="...." style={{ zIndex: 1, height: "11rem" }} />
                     </div>
                     <div className="card-body" >
                        <h5 className="card-title">{value.eventtitle.slice(0, 40)}...</h5>
                        <p className="card-text text-justify" style={{ color: "#808080eb" }}>{value.description.slice(0, 90)}...</p>
                        <span style={{ color: "#808080eb", fontSize: "12px" }}>eventdate:-{format(value.createdAt)}</span>
                        <br />
                        <span style={{ color: "#808080eb" }}>Author by <b style={{ color: "black" }}>{value.username}</b> </span>
                        <br />
                        <Link className="mt-2 btn btn-primary" to={`/event/${value._id}`} style={{ backgroundColor: "#1d2a57", borderRadius: " 16px" }} onClick={() => onhandleClick(value._id)}>Read More<i className="fas fa-paper-plane mx-2"></i></Link>
                     </div>
                  </div>
               </div >

            </Fade>
            // {`${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()}`}
         }
      </>
   )
}

export default ViewEvent
