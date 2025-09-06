import { Button } from '@mui/material'
import React, { useContext } from 'react'
import AllContext from '../../Context/AllContext'

export default function Managesnotice({ value, index }) {
   const Context = useContext(AllContext)
   const { deleteNotice, downloadNotice } = Context
   return (
       <div>
       <div className="card text-dark  mb-3 mx-2 dashboard p-3" style={{ borderRadius: "20px", backgroundColor: "#d8e0e982" }}>
          <div className="pt-2 pb-3">
             <p><b className='detailField'>({index+1})&nbsp;&nbsp;</b><span className=''>{value.title}</span></p>
             <hr />
             {value.content !== "" && <p><span className='detail'> {value.content}</span></p>}
             <div className="d-flex flex-wrap justify-content-evenly">
      
             <div className="text-center">
               {value.pdf !== "" && <Button variant='outlined' onClick={()=>{downloadNotice(value._id,value.pdf)}} >Download&nbsp;&nbsp;<i className="fas fa-download"></i></Button>}
               <Button onClick={()=>deleteNotice(value._id)} variant='outlined' color="error" className="mx-2 text-danger">Delete&nbsp;&nbsp;<i className="fas fa-trash-alt "></i></Button>
            </div>
             </div>
          </div>
       </div>
    </div>
   )
}
