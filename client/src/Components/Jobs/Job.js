import React from 'react';
import './viewjob.css'
import Fade from 'react-reveal/Fade';
import {format} from 'timeago.js'
export default function Job(props) {
   const { value } = props
   const date = new Date(value.lastdate)
   const lastdate = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`
   const today = new Date()
   // console.log(today)
   // console.log(date)
   // {value.jobdescription}
   // const data = " Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, unde! Iure esse dolore illo facilis magni sunt aliquam molestias temporibus fuga laboriosam, cumque velit reiciendis nisi quia ea exercitationem recusandae tempora quidem quo saepe ratione est voluptas pariatur? Dolores odit laborum natus illo vitae."

   return <>
      <Fade left>
         <div className="card mb-3  cardbody" style={{ margin: "0px auto", maxWidth: "75vw", border: "1px solid black", height: "auto",backgroundColor:"#f1f5f8" }}>
            <div className="row g-1">
               <div className="col-md-5 divimage" >
                  <img src={`http://localhost:8000/public/images/jobs/${value.jobimage}`} className="img-fluid rounded-start jobimage" alt="..." />
               </div>
               <div className="col-md-7 py-3 divContent">
                  <div className="card-body text-justify">
                     <h4 className="card-title text-justify" style={{ color: "#1d2a57" }}>{value.jobtitle.toUpperCase()}</h4>
                     <p className="card-text text-muted  text-justify" style={{ color: "#1d2a57" }}
                     >{value.jobdescription}</p>
                     <span style={{ color: "#1d2a57" }}>Job Designtation : <b className="text-muted">{value.jobdesignation}</b></span><br />
                     <span style={{ color: "#1d2a57" }}>Company Name : <b className="text-muted">{value.companyname}</b></span><br />
                     <span style={{ color: "#1d2a57" }}>Country Name : <b className="text-muted">{value.country}</b></span><br />
                     <span style={{ color: "#1d2a57" }}>State Name : <b className="text-muted">{value.state}</b></span><br />
                     <span style={{ color: "#1d2a57" }}>City Name : <b className="text-muted">{value.city}</b></span><br />
                     <span style={{ color: "#1d2a57" }}>Contact Us : <b className="text-muted">{value.useremail}</b></span><br />
                     <span style={{ color: "#1d2a57" }}>Last Date : <b className="text-muted">{format(value.createdAt)}</b></span><br />
                  </div>
                  <div>
                     <a href={value.joburl} rel="noreferrer" target="_blank">
                        <button className='btn btn-primary mx-3' disabled={today >= date && true} >{today >= date ? "Expired" : "Read More & Apply"} <i className="fas fa-angle-right mx-1"></i> </button>
                     </a>
                     <a href={`mailto:${value.useremail}`}>
                     <button className='btn btn-warning'>Mail <i className="fas fa-envelope"></i></button></a>

                  </div>
               </div>

            </div>
         </div>
      </Fade>
   </>
}
