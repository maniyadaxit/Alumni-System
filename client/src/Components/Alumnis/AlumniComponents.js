import React, { useContext, useEffect, useState } from 'react'
import AllContext from '../../context/AllContext'
import { format } from 'timeago.js'
import './alumni.css'

export default function AlumniComponents() {
   const [searchTerm2, setSearchTerm2] = useState("")
   const Context = useContext(AllContext)
   const { allAlumni, AllAlumni } = Context

   useEffect(() => {
      AllAlumni()
   }, [])


   return (
      <>
         <div className='text-center'>
            <input type="text" className="form-control my-3" placeholder="Search with (Name or passing year)..." onChange={(event) => { setSearchTerm2(event.target.value) }} style={{ width: "30%", margin: "auto" }} />
         </div>
         <div className="my-4 d-flex justify-content-around flex-wrap" style={{ width: "100%" }}>

            {
               allAlumni.filter(value => {
                  const date = new Date(value.passyear)
                  if (searchTerm2 === "")
                     return value
                  else if (value.fname.toLowerCase().includes(searchTerm2.toLowerCase()) || value.lname.toLowerCase().includes(searchTerm2.toLowerCase())|| date.toString().includes(searchTerm2))
                     return value
               }).map((value) => {
                  const date = new Date(value.passyear)
                  console.log()
                  return value.status === 'active' && <div className="card my-3 cardhover" style={{ width: "350px", backgroundColor: "#f1f5f8" }} key={value._id}>
                     <img src={`http://localhost:8000/public/images/user/${value.image}`} className="mt-2 card-img-top" alt="..." style={{ height: "38vh",width:"95%",margin:"auto" }} />
                     <div className="card-body">
                        <p className='m-0' ><b>Name : </b>{value.fname + " " + value.lname}</p>
                        {
                           value.hideEmail !== "yes" && <p className='m-0' ><b>Email : </b>{value.email}</p>
                        }
                        <p className='m-0' ><b>PassYear : </b>{date.getFullYear()}</p>
                        <p className='m-0' ><b>PlatForm : </b>{value.platform}</p>
                        <p className='m-0' ><b>Company Name : </b>{value.companyname}</p>
                        <p className='m-0' ><b>Work Experience : </b>{format(value.workexp)}</p>
                        <p className='m-0' ><b>Depertment : </b>{value.depertment}</p>
                        <p className='m-0' ><b>City : </b>{value.city}</p>
                       {
                          value.hidePhone !== "yes" &&  <p className='m-0' ><b>pno : </b>{value.pno}</p>
                       }
                     </div>
                  </div>
               })
            }
         </div>
      </>
   )
}
