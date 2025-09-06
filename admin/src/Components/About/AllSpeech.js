import { Button } from '@mui/material'
import React, { useContext } from 'react'
import AllContext from '../../Context/AllContext'

export default function AllSpeech({value,index}) {
 
   const Context = useContext(AllContext)
   const {deleteSpeech} = Context

   return (
      <div className="mt-5 speech" style={{ width: "450px", textAlign: "justify" }} >
         <img className="aboutImg" src={`http://localhost:8000/public/images/speech/${value.image}`} alt="" style={{ width: "40px", height: "40px" }} />
         <i class="fas fa-quote-right"></i><br />
         {value.speech}
         <div className='mx-3 mt-2'>
            <p style={{ margin: "0px", padding: "0px" }}><b>{value.name}</b></p>
            <span>{value.profession}</span>
         </div>
         <Button className='mt-3' variant='outlined' color="error" onClick={()=>deleteSpeech(value._id)} >Delete</Button>
      </div>
   )
}
