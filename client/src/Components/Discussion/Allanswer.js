import React from 'react'
import './textfield.css'

export default function Allanswer(props) {
   const {value} = props
   return (
      <div>
         <div>
            <img src={`http://localhost:8000/public/images/user/${value.userimage}`} alt="" style={{ width: "45px", height: "45px", borderRadius: "100%" }} /><span className="mx-2"style={{borderBottom:"2px solid #ffc107"}} >{value.username.toUpperCase()}</span>
            <div className='my-2 text-justify' >
               <pre className='container py-3 ans' style={{width:"90%",margin:"0px 0px 0px 3%",fontWeight:" bolder",fontSize:"18px"}} >
               &rarr; {value.answer}
               </pre>
            </div>
         </div>
      </div>
   )
}
