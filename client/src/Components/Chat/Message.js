import React from 'react'
import { format } from 'timeago.js'
import Fade from 'react-reveal/Fade';

export default function Message({ message, own }) {



   return (
      <Fade bottom>
         <div className={`${own ? "chat-message-right pb-4" : "chat-message-left pb-4"}`} style={{ width: "70%" }}>
            <div>
               <div className="text-muted small text-nowrap mt-2">{format(message.createdAt)}</div>
            </div>
            <div className={`flex-shrink-1 rounded py-2 px-3 mr-3 ${own ? " bg-light" : "bg-warning text-dark"}`}>
               <div className="font-weight-bold mb-1">{message.fname}</div>
               {message.text}
            </div>
         </div>
      </Fade>

   )
}
