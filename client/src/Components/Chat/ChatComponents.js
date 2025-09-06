import React, { useContext, useEffect, useRef, useState } from 'react'
import './Chat.css'
import Conversation from './Conversation'
import Message from './Message'
import AllContext from '../../context/AllContext'
import axios from 'axios'
import { io } from "socket.io-client"
import ChatOnline from './ChatOnline'

export default function ChatComponents() {

   const host = "http://localhost:8000"
   const Context = useContext(AllContext)
   const { userdetail, AllAlumni, allAlumni, AddFriend, setConversations, conversations } = Context

   const [currentChat, setCurrentChat] = useState(null)
   const [newMessage, setNewMessage] = useState("")
   const [arrivalMessage, setArrivalMessage] = useState(null)
   const [messages, setMessages] = useState([])
   const [onlineUsers, setOnlineUsers] = useState([])
   const socket = useRef(io("ws://localhost:8900"))
   const scrollRef = useRef()
   const ref = useRef(null)
   const [searchTerm2, setSearchTerm2] = useState("")
   const [searchTerm3, setSearchTerm3] = useState("")
   const [searchTerm, setSearchTerm] = useState("")




   useEffect(() => {
      // userDetail()
      socket.current = io("ws://localhost:8900")
      socket.current.on("getMessage", data => {
         setArrivalMessage({
            sender: data.senderId,
            text: data.text,
            createdAt: Date.now()
         })
      })
      // console.lof
   }, [])




   useEffect(() => {
      arrivalMessage && currentChat?.members.includes(arrivalMessage.sender) && setMessages(prev => [...prev, arrivalMessage]);
   }, [arrivalMessage, currentChat])


   useEffect(() => {
      socket.current.emit("addUser", userdetail._id)
      socket.current.on("getUsers", users => {
         setOnlineUsers(users)
      })
   }, [userdetail._id])



   useEffect(() => {

      const getConversations = async () => {
         try {
            const result = await axios.get(host + "/conversation/" + userdetail._id)
            setConversations(result.data)
         } catch (error) {
            console.log(error)
         }
      }
      getConversations()

   }, [userdetail])


   useEffect(() => {
      const getMessages = async () => {
         try {
            const result = await axios.get(`${host}/messages/${currentChat?._id}`)
            // console.log(result)
            setMessages(result.data)
         } catch (error) {
            console.log(error)
         }
      }
      getMessages()
   }, [currentChat])


   const handleSubmit = async (e) => {
      e.preventDefault()
      const message = {
         sender: userdetail._id,
         text: newMessage,
         conversationId: currentChat._id
      }

      const receiverId = currentChat.members.find(member => member !== userdetail._id)

      socket?.current.emit("sendMessage", {
         senderId: userdetail._id,
         receiverId,
         text: newMessage,
      })
      try {
         const result = await axios.post(`${host}/messages`, message)
         // console.log(messages)
         // console.log(messages)
         setMessages([...messages, result.data])
         setNewMessage("")
      } catch (error) {
         console.log(error)
      }
   }


   useEffect(() => {
      scrollRef.current?.scrollIntoView({ behavior: "smooth" })
   }, [messages])



   return (
      <div className='mb-5 mt-2' style={{ maxWidth: "100%", boxSizing: "border-box", overflow: "hidden" }}>
         <main className="content">
            <div className=" p-0">
               {/* <h1 className="h3 mb-3 text-center">Let's Message</h1> */}

               <div className="card">
                  <div className="row g-0">
                     <div className={`col-12 col-lg-5 col-xl-3  border-right`}>

                        <div className="px-4 d-none d-md-block">
                           <div className="">
                              <p className='text-center'>All Friends</p>
                              <div className="">
                                 <input type="text" className="form-control my-3" placeholder="Search..." onChange={(event) => { setSearchTerm2(event.target.value) }} />
                              </div>
                           </div>
                        </div>
                        <div style={{ maxHeight: "400px", overflowY: "scroll" }}>
                           {
                              conversations.map((c) => (
                                 <div onClick={() => { setCurrentChat(c) }} key={c._id}>
                                    <Conversation conversation={c} currentUser={userdetail} searchTerm2={searchTerm2} />
                                 </div>

                              ))
                           }
                        </div>

                        <hr className="d-block d-lg-none mt-1 mb-0" />
                     </div>
                     <div className="col-12 col-lg-7 col-xl-6">
                        <div className="py-2 px-4 border-bottom d-none d-lg-block">
                           <div className="d-flex align-items-center justify-content-end py-1">

                              <div className=''>
                                 <button className="btn btn-warning" onClick={() => { ref.current.click(); AllAlumni() }}>Add Friends</button>
                              </div>

                           </div>
                        </div>

                        <div className="position-relative" style={{ minHeight: "400px" }}>
                           {currentChat ?
                              <div className="chat-messages p-4">
                                 {
                                    messages.map((m, index) => (
                                       <div ref={scrollRef} key={index}>
                                          <Message message={m} own={m.sender === userdetail._id} />
                                       </div>
                                    ))
                                 }

                                 {/* <Message own={true} /> */}
                              </div> : <p className='noConv mx-1'>Open a conversation to start a chat...</p>}
                        </div>

                        <div className="flex-grow-0 py-3 px-4 border-top">
                           <div className="input-group">
                              <textarea type="text" className="form-control" placeholder="Type your message" onChange={(e) => setNewMessage(e.target.value)} value={newMessage} />
                              <button className="btn btn-primary" type="submit" onClick={handleSubmit}>Send</button>
                           </div>
                        </div>

                     </div>
                     <div className={`col-12 col-lg-5 col-xl-3  border-left`}>

                        <div className="px-4 d-none d-md-block">
                           <div className="">
                           <p className='text-center'>Online Friends</p>
                              <div className="">
                                 <input type="text" className="form-control my-3" placeholder="Search..." onChange={(event) => { setSearchTerm(event.target.value) }} />
                              </div>
                           </div>
                        </div>
                        <div style={{ maxHeight: "400px", overflowY: "scroll" }}>

                           {
                              onlineUsers.map((value) => {
                                 return value.userId !== null && value.userId !== userdetail._id ? <ChatOnline value={value} searchTerm={searchTerm} key={value.id} /> : ""
                              })
                           }

                        </div>

                        <hr className="d-block d-lg-none mt-1 mb-0" />
                     </div>
                  </div>
               </div>
            </div>
         </main>
         <button type="button" className="btn btn-primary" ref={ref} data-toggle="modal" data-target="#exampleModalCenter" style={{ display: "none" }}>
         </button>
         <div className="modal fade " id="exampleModalCenter" tabIndex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered" role="document">
               <div className="modal-content">
                  <div className="modal-header">
                     <h5 className="modal-title" id="exampleModalLongTitle">Add Friends</h5>
                     <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                     </button>
                  </div>
                  <div className="modal-body">
                     <input type="text" className="form-control my-3" placeholder="Search..." onChange={(event) => { setSearchTerm3(event.target.value) }} />
                     {
                        allAlumni.filter(value=>{
                           if(searchTerm3 === "")
                              return value
                           else if(value.fname.toLowerCase().includes(searchTerm3.toLowerCase()) || value.lname.toLowerCase().includes(searchTerm3.toLowerCase()))
                              return value
                        }).map((value) => {
                           // console.log(userdetail._id)
                           return value._id !== userdetail._id && <div className='py-2 border-top' key={value._id}>
                              <img src={`http://localhost:8000/public/images/user/${value.image}`} className="rounded-circle mr-1" alt="Sharon Lessman" width="40" height="40" />
                              <strong className='mx-4'>{value.fname + " " + value.lname}</strong>
                              <button className="btn btn-primary float-end" onClick={() => AddFriend(userdetail._id, value._id)} >Add User</button>
                           </div>

                        })
                     }
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}
