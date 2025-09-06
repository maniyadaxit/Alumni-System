import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function ChatOnline({ value ,searchTerm}) {
   const host = "http://localhost:8000"

   const online = true
   const [friends, setFriends] = useState([])
   useEffect(() => {
      const getUser = async () => {
         try {
            const result = await axios.get(`${host}/findUserUsingId/${value.userId}`)
            // console.log("user", result.data)
            setFriends(result.data)
         } catch (error) {
            console.log(error)
         }
      }
      getUser()
   }, [])

   return (
      <>
         {
            friends.filter(friend=>{
               if(searchTerm === "")
                  return friend
               else if(friend.fname.toLowerCase().includes(searchTerm.toLowerCase()) || friend.lname.toLowerCase().includes(searchTerm.toLowerCase()))
                  return friend
            }).map((friend) => {
               return <div className="list-group-item list-group-item-action border-0" >
                  <div className="d-flex align-items-start">
                     <img src={`http://localhost:8000/public/images/user/${friend.image}`} className="rounded-circle mr-1" alt="Vanessa Tucker" width="40" height="40" />
                     <div className="flex-grow-1 ml-3">
                        {friend.fname + " " + friend.lname}
                        <div className="small"><span className={`fas fa-circle chat-${online ? "online" : "offline"} mx-1`}></span>{online ? "online" : "offline"}</div>
                     </div>
                  </div>
               </div>

            })
         }
      </>

   )
}
