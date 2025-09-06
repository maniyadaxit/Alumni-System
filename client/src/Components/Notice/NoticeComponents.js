import { Button } from '@mui/material'
import React, { useContext, useEffect } from 'react'
import AllContext from '../../context/AllContext'
import {format} from 'timeago.js' 
export default function NoticeComponents() {

  const Context = useContext(AllContext)
  const { AllNotice, allNotice,downloadNotice } = Context

  useEffect(() => {
    AllNotice()
  }, [])

  return (
    <div className='d-flex flex-wrap justify-content-center'>
      {
        allNotice.map((value, index) => {
          return <div className="card m-5 p-2" style={{ width: "19rem", borderRadius: "10px", backgroundColor: "#f1f5f8" }}>
            <div className="pt-2 pb-3">
              <p><b className='detailField'>({index + 1})&nbsp;&nbsp;</b><span className=''>{value.title}</span></p>
              <hr />
              {value.content !== "" && <p><span className='detail'> {value.content}</span></p>}
              <p>Upload time : {format(value.createdAt)}</p>
              <div className="d-flex flex-wrap justify-content-evenly">

                <div className="text-center">
                  {value.pdf !== "" && <Button variant='outlined' onClick={() => { downloadNotice(value._id, value.pdf) }} >Download&nbsp;&nbsp;<i className="fas fa-download"></i></Button>}
                 
                </div>
              </div>
            </div>
          </div>
        })
      }
    </div >
  )
}
