import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import AllContext from '../../context/AllContext'

export default function Conversation({ conversation, currentUser, searchTerm2 }) {
   const host = "http://localhost:8000"

   const [user, setUser] = useState([])


   useEffect(() => {
      const friendId = conversation.members.find(m => m !== currentUser._id)
      // getuser
      const getUser = async () => {
         try {
            const result = await axios.get(`${host}/findUserUsingId/${friendId}`)
            // console.log(result.data[0])
            setUser(result.data)
         } catch (error) {
            console.log(error)
         }
      }

      getUser()
   }, [conversation, currentUser])
   // setUser(conversationsFriend)



   return (

      <>
         {
            user.filter(value=>{
               if(searchTerm2 === "")
                  return value
               else if(value.fname.toLowerCase().includes(searchTerm2.toLowerCase()) || value.lname.toLowerCase().includes(searchTerm2.toLowerCase()))
                  return value
            }).map((value) => {
               return <div className="list-group-item list-group-item-action border-0" key={value._id} >

                  <div className="d-flex align-items-start">
                     <img src={`http://localhost:8000/public/images/user/${value.image}`} className="rounded-circle mr-1" alt="Vanessa Tucker" width="40" height="40" />
                     <div className="flex-grow-1 ml-3">
                        {value.fname + " " +value.lname}
                     </div>
                  </div>
               </div>
            })
         }
      </>
   )
}
