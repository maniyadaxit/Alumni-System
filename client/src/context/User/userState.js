import React, { useState } from "react";
import AllContext from "../AllContext";
import axios from "axios";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import FileDownload from 'js-file-download'

// import UserDetail from "../../Components/UserDetail.js/UserDetail";
const eventhost = "http://localhost:8000/event"


// import firebase from 'firebase/app';
// import 'firebase/storage'


// const firebaseConfig = {
//    apiKey: "AIzaSyAMqP-QbKr4VCRQDocbvS5hTswOW7LWAHQ",
//    authDomain: "server-4ebf6.firebaseapp.com",
//    projectId: "server-4ebf6",
//    storageBucket: "server-4ebf6.appspot.com",
//    messagingSenderId: "481874964163",
//    appId: "1:481874964163:web:afae0627a7f61941183c76"
// };

// firebase.initializeApp(firebaseConfig)
// const uploadTask = firebase.storage().ref(`images/${value.erno}.jpg`).put(value.image);
// uploadTask.on(
//    "state_changed",
//    snapshot=>{},
//    error =>{
//       console.log(error);
//    },
//    ()=>{
//       firebase.storage()
//       .ref("images")
//       .child(`${value.erno}.jpg`)
//       .getDownloadURL()
//       .then(url=>{
//          console.log(url)
//       })
//    }
// )

// console.log(value.image);

const host = "http://localhost:8000"

const UserState = (props) => {
   const [user, setuser] = useState([])
   const [show, setshow] = useState(true)
   const [allNews, setAllNews] = useState([])
   const [userNews, setUserNews] = useState([])
   const [event, setEvent] = useState([])
   const [detailEvent, setdetailEvent] = useState([])
   const [alljob, setAllJob] = useState([]);
   const [userdetail, setUserDetail] = useState({});
   const [allDiscussionDetail, setAllDiscussionDetail] = useState([])
   const [allAnswer, setAllAnswer] = useState([])
   const [allPoll, setAllPoll] = useState([])
   const [allans, setallans] = useState(0)
   const [ratio, setratio] = useState([])
   const [token, setToken] = useState(localStorage.getItem('auth-token'))
   const [allFAQ, setAllFAQ] = useState([])
   const [allCommitte, setAllCommitte] = useState([])
   const [allgallery, setAllgallery] = useState([])
   const [progress, setProgress] = useState(0)
   const [allAlumni, setAllAlumni] = useState([])
   const [conversations, setConversations] = useState([])
   const [allNotice, setAllNotice] = useState([])
   const [allSpeech, setAllSpeech] = useState([])

   const resetpassword = async(value) => {
      try {
         const result = await axios.put(`${host}/resetpassword`,value)
         console.log(result.data)
         toast.success("SuccessFully Password Update...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
         // history.push("http://localhost:3000/")
      } catch (error) {
         toast.error("Password update error...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      }
   }

   const sendEmail = async(value) => {
      try {
         setProgress(25)
         const result = await axios.post(`${host}/sendEmail`,value)
         setProgress(50)
         toast.success("SuccessFully Email send...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
         setProgress(100)
      } catch (error) {
         console.log(error)
         toast.error("Email error...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      }
   }


   const Allspeech = async() => {
      try {
         const result = await axios.get(`${host}/aboutSpeech/allSpeech`)
         const data = result.data
         setAllSpeech(data)
      } catch (error) {
         console.log(error)
      }
   }


   const hideDetail = async(value,id) => {
      try {
         const result = await axios.put(`${host}/hideDetail/${id}`,value)
         console.log(result)
      } catch (error) {
         console.log(error)
      }
   }


   // download notice
   const downloadNotice = async (id, pdf) => {
      try {
         // console.log(pdf)
         const result = await axios.get(`${host}/notice/downloadNotice/${id}`, { responseType: 'blob' })
         FileDownload(result.data[0], pdf)
         // console.log(result) 
      } catch (error) {
         console.log(error)
      }
   }




   const AllNotice = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/notice/allNotice`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         // console.log(data)
         setAllNotice(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const deleteNews = async (id) => {
      try {
         const result = await axios.delete(`${host}/News/deletenews/${id}`)
         ShowNews()
      } catch (error) {
         console.log(error)
      }
   }
   const deleteEvent = async (id) => {
      try {
         const result = await axios.delete(`${host}/event/deleteevent/${id}`)
         view_All_Event()
      } catch (error) {
         console.log(error)
      }
   }
   const deleteJob = async (id) => {
      try {
         const result = await axios.delete(`${host}/job/deletejob/${id}`)
         allJob()
      } catch (error) {
         console.log(error)
      }
   }

   const deleteDiscussion = async (id) => {
      try {
         const result = await axios.delete(`${host}/discussion/deleteDiscussion/${id}`)
         AllDiscussion()
      } catch (error) {
         console.log(error)
      }
   }

   //   find dp

   // const FindDp = async(user) => {
   //    try {
   //       // console.log(user)
   //    const result = await axios.get(`${host}/findUserUsingId/${user}`)
   //    const data = result.data[0]
   //    // console.log(data)
   //    setDp(data)
   //    } catch (error) {
   //       console.log(error)
   //    }
   // }

   // Add friend
   const AddFriend = async (senderId, receiverId) => {
      try {
         const formData = new FormData()
         formData.append("senderId", senderId)
         formData.append("receiverId", receiverId)
         // console.log(formData)
         const result = await axios.post(`${host}/conversation/`, formData)
         // console.log(result.data)
         setConversations([...conversations, result.data])
      } catch (error) {
         console.log(error)
      }
   }

   // getuser

   const AllAlumni = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/showusersId`)
         setProgress(50)
         const data = result.data
         console.log(data)
         setProgress(70)
         setAllAlumni(data)
         setProgress(100)

      } catch (error) {
         console.log(error)
      }
   }

   // getconversation 
   const updateUser = async (value,id) => {
      try {
         if (value.oldpassword !== "" && value.password === "") {
            return toast.error("Please enter new password...", {
               position: "top-center",
               autoClose: 2000,
               hideProgressBar: false,
               closeOnClick: true,
               pauseOnHover: false,
               draggable: true,
               progress: undefined,
            });
         }
         if (value.oldpassword !== "" && value.password !== "" && value.confirmpassword === "") {
            return toast.error("Please re-enter password...", {
               position: "top-center",
               autoClose: 2000,
               hideProgressBar: false,
               closeOnClick: true,
               pauseOnHover: false,
               draggable: true,
               progress: undefined,
            });
         }
       
         const formData = new FormData()
         formData.append("platform",value.platform)
         formData.append("companyname",value.companyname)
         formData.append("city",value.city)
         formData.append("pno",value.pno)
         formData.append("image",value.image)
         formData.append("password",value.password)
         formData.append("oldpassword",value.oldpassword)

         const result = await axios.put(`${host}/updateuser/${id}`,formData,{
            header: {
               'Content-Type': 'multipart/form-data'
            }
         })
         console.log(result)
         AllAlumni()
         userDetail()
         toast.success("Success! Update your data...", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });

      } catch (error) {
         console.log(error)
         toast.success("Error! Update data...", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      }
   }

   // add user
   const addUser = async (value) => {
      try {


         const formData = new FormData()
         formData.append("fname", value.fname)
         formData.append("lname", value.lname)
         formData.append("gender", value.gender)
         formData.append("email", value.email)
         formData.append("erno", value.erno)
         formData.append("passyear", value.passyear)
         formData.append("depertment", value.depertment)
         formData.append("pno", value.pno)
         formData.append("image", value.image)
         formData.append("password", value.password)
         formData.append("platform", value.platform)
         formData.append("companyname", value.companyname)
         formData.append("workexp", value.workexp)
         formData.append("city", value.city)

         // call api 

         const result = await axios.post(`${host}/signup`, formData, {
            header: {
               'Content-Type': 'multipart/form-data'
            }
         })
         // console.log(result.data)
         if (result) {
            toast.success("Success! we are send Email...", {
               position: "top-right",
               autoClose: 3000,
               hideProgressBar: false,
               closeOnClick: true,
               pauseOnHover: true,
               draggable: true,
               progress: undefined,
            });
         }
      } catch (error) {
         toast.error('Error ! Please try with another email...', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      }
   }

   // login user

   const logIn = async (value) => {
      try {
         const result = await axios.post(`${host}/loginuser`, value)
         if (result.data.error) {
            return toast.error(result.data.error, {
               position: "top-right",
               autoClose: 5000,
               hideProgressBar: false,
               closeOnClick: true,
               pauseOnHover: true,
               draggable: true,
               progress: undefined,
            });
         }

         localStorage.setItem("auth-token", JSON.stringify(result.data.authtoken));
         toast.success('Login Successfully...', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
         setshow(false)
      } catch (error) {
         toast.error("Server error...", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      }
   }


   // TODO:=================================// News
   // show news
   const ShowNews = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/News/allnews`)
         setProgress(50)
         const data = await result.data
         setProgress(75)
         setAllNews(data)
         setProgress(100)
      } catch (error) {
         setAllNews('No News Define')
      }
   }

   // Add News
   const Add_News = async (value) => {
      try {
         setProgress(25)
         const token = localStorage.getItem("auth-token")
         const formData = new FormData()
         formData.append('title', value.title)
         formData.append('newsurl', value.url)
         formData.append('channelname', value.channelname)
         formData.append('country', value.country)
         formData.append('state', value.state)
         formData.append('city', value.city)
         formData.append('newsType', value.Type)
         formData.append('description', value.description)
         formData.append('news_image', value.image)
         setProgress(50)
         const result = await axios.post(`${host}/News/addNews`, formData, {
            headers: {
               'Content-Type': 'multipart/form-data',
               'auth-token': JSON.parse(token)
            }
         })
         // console.log(result)
         setProgress(75)
         const data = await result.data.result
         const message = await result.data.message
         setProgress(100)
         toast.success(message, {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
         // console.log(data)
         setTimeout(() => {
            setAllNews(allNews.concat(data))
         }, 3000);

      } catch (error) {
         toast.error("Server Error...", {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      }
   }

   // View_user
   // const viewuser = async (id) => {
   //    try {
   //       // console.log(id)
   //       const result = await axios.get(`${host}/News/viewuser/${id}`)
   //       const data = await result.data
   //       result.status(200).json(data)
   //    } catch (error) {
   //       console.log(error)
   //    }
   // }

   const detailNews = async (id) => {
      try {
         setProgress(25)
         // console.log("dfs")
         const result = await axios.get(`${host}/News/detailnews/${id}`)
         setProgress(50)
         const data = await result.data
         setProgress(75)
         setUserNews(data)
         setProgress(100)
         // console.log(userNews)
      } catch (error) {
         console.log(error)
      }
   }


   // TODO: events

   // TODO: Add Events
   const Add_Event = async (value) => {
      try {
         setProgress(25)
         const formDate = new FormData()
         const eventurl = value.eventurl !== "" ? value.eventurl : "event url are not available"
         formDate.append('eventtitle', value.eventtitle)
         formDate.append('eventdate', value.eventdate)
         formDate.append('description', value.description)
         formDate.append('country', value.country)
         formDate.append('state', value.state)
         formDate.append('city', value.city)
         formDate.append('image', value.image)
         formDate.append('eventurl', eventurl)
         const token = localStorage.getItem("auth-token")
         const result = await axios.post(`${eventhost}/addevent`, formDate, {
            headers: {
               'Content-Type': 'multipart/form-data',
               'auth-token': JSON.parse(token)
            }
         })
         setProgress(50)
         const data = await result.data
         setProgress(75)
         setEvent(event.concat(data))
         setProgress(100)
         toast.success("event successfully add", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("event add error..!", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      }
   }

   // TODO:View all event
   const view_All_Event = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${eventhost}/allevent`)
         setProgress(50)
         const data = await result.data
         setProgress(75)
         setEvent(data)
         setProgress(100)

      } catch (error) {
         console.log(error)
      }
   }

   const detail_Event = async (id) => {
      try {
         setProgress(25)
         // console.log(id)
         const result = await axios.get(`${eventhost}/detailevent/${id}`)
         setProgress(50)
         const data = await result.data
         setProgress(75)
         setdetailEvent(data)
         setProgress(100)

      } catch (error) {
         console.log(error)
      }
   }

   // TODO: event join
   const eventjoin = async (eventID, userID, fname,lname,erno, eventname) => {
      try {
         const username = fname + " " + lname
         const value = { eventID, userID, username,erno,eventname}
         const result = await axios.post(`${eventhost}/joinuser`, value)
         localStorage.setItem(eventID, eventID)
         console.log(result)
      } catch (error) {
         console.log(error)

      }
   }

   // TODO: Job

   //  Add Job
   const addJob = async (value) => {
      setProgress(25)
      const formdata = new FormData()
      const url = value.joburl === "" ? "Url are not define" : value.joburl
      formdata.append('jobtitle', value.jobtitle)
      formdata.append('companyname', value.companyname)
      formdata.append('jobdesignation', value.jobdesignation)
      formdata.append('country', value.country)
      formdata.append('state', value.state)
      formdata.append('city', value.city)
      formdata.append('jobdescription', value.jobdescription)
      formdata.append('jobimage', value.image)
      formdata.append('joburl', url)
      formdata.append('lastdate', value.lastdate)
      const token = localStorage.getItem("auth-token")
      setProgress(50)
      try {
         const result = await axios.post(`${host}/job/addJob`, formdata, {
            headers: {
               'Content-Type': 'multipart/form-data',
               'auth-token': JSON.parse(token)
            }
         })
         setProgress(75)
         const data = await result.data
         console.log(data)
         setAllJob(alljob.concat(data))
         setProgress(100)
         toast.success("job successfully add", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Job add error", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      }
   }

   const allJob = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/job/alljob`)
         setProgress(50)
         const data = await result.data
         setProgress(75)
         setAllJob(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const userDetail = async () => {
      try {
         // console.log(localStorage.getItem('auth-token'))
         const result = await axios.get(`${host}/user`, {
            headers: {
               'auth-token': JSON.parse(localStorage.getItem('auth-token'))
            }
         })
         const data = await result.data
         // console.log(data)
         setUserDetail(data)

      } catch (error) {
         console.log(error)
      }
   }

   const deleteAccount = async (value) => {
      try {
         // console.log(value)
         setProgress(0)
         const result = await axios.delete(`${host}/deleteuser/${value}`)
         setProgress(25)
         console.log(result)
         setProgress(50)
         localStorage.removeItem('auth-token')
         // setToken(null)
         setProgress(100)

      } catch (error) {
         console.log(error)
      }

   }

   // Add discussion

   const AddDiscussion = async (value) => {
      try {
         setProgress(25)
         const result = await axios.post(`${host}/discussion/AddDiscussion`, value, {
            headers: {
               'auth-token': JSON.parse(localStorage.getItem('auth-token'))
            }
         })
         setProgress(50)
         const data = result.data
         setProgress(75)
         setAllDiscussionDetail(allDiscussionDetail.concat(data))
         setProgress(100)
         toast.success("Discussion successfully add", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Discussion add error", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      }
   }

   const AllDiscussion = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/discussion/AllDiscussion`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         // console.log(data)
         setAllDiscussionDetail(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const AddAnswer = async (value, id) => {
      try {
         setProgress(25)
         const result = await axios.post(`${host}/discussion/AddAnswer`, { value, id }, {
            headers: {
               'auth-token': JSON.parse(localStorage.getItem('auth-token'))
            }
         })
         setProgress(50)
         const data = result.data
         setProgress(75)
         // console.log(result)
         setAllAnswer(allAnswer.concat(data))
         setProgress(100)
         toast.success("Answer successfully add", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Answer add error", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      }
   }

   const AllAnswer = async (value) => {
      try {
         const result = await axios.get(`${host}/discussion/AllAnswer/${value}`)
         const data = result.data
         // console.log(data)
         setAllAnswer(data)
      } catch (error) {
         console.log(error)
      }

   }

   // Poll

   const findOnePoll = async (value) => {
      try {
         const result = await axios.get(`${host}/Poll/findOne/${value}`)
         const data = result.data
         setallans(data[0].AllAns)
         setratio([data[0].Ans1, data[0].Ans2, data[0].Ans3, data[0].Ans4])
         // console.log(value)
      } catch (error) {
         console.log(error)
      }

   }

   const AllPoll = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/Poll/allPoll`)
         setProgress(50)
         const data = result.data
         // console.log(data)
         setProgress(75)
         setAllPoll(data)
         setratio([data[0].Ans1, data[0].Ans2, data[0].Ans3, data[0].Ans4])
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const Ans1 = async (value) => {
      try {
         const result = await axios.put(`${host}/Poll/option1/${value}`)
         // const data = result.data
         findOnePoll(value)
         //   const ration = data.Ans1 * 100/data.AllAns
         // setans1(ration)
         // setratio([data[0].Ans1,data[0].Ans2,data[0].Ans3,data[0].Ans4])
         // setallans(data[0].AllAns)

      } catch (error) {
         console.log(error)
      }
   }
   const Ans2 = async (value) => {
      try {
         const result = await axios.put(`${host}/Poll/option2/${value}`)
         // const data = result.data
         findOnePoll(value)
         // const ration = data.Ans2* 100/data.AllAns
         // setratio([data[0].Ans1,data[0].Ans2,data[0].Ans3,data[0].Ans4])
         // setallans(data[0].AllAns)
      } catch (error) {
         console.log(error)
      }
   }
   const Ans3 = async (value) => {
      try {
         const result = await axios.put(`${host}/Poll/option3/${value}`)
         // const data = result.data
         findOnePoll(value)
         // const ration = data.Ans3 * 100/data.AllAns
         // setratio([data[0].Ans1,data[0].Ans2,data[0].Ans3,data[0].Ans4])
         // setallans(data[0].AllAns)
      } catch (error) {
         console.log(error)
      }
   }
   const Ans4 = async (value) => {
      try {
         const result = await axios.put(`${host}/Poll/option4/${value}`)
         // const data = result.data
         findOnePoll(value)
         // const ration = data.Ans4 * 100/data.AllAns
         // setratio([data[0].Ans1,data[0].Ans2,data[0].Ans3,data[0].Ans4])
         // setallans(data[0].AllAns)

      } catch (error) {
         console.log(error)
      }
   }

   const isLogin = async () => {
      try {
         // const admintoken = localStorage.getItem('auth-token')
         // console.log(admintoken)
         const result = await axios.get(`${host}/islogin`, {
            headers: {
               'auth-token': JSON.parse(localStorage.getItem('auth-token'))
            }
         })
         // console.log(result)
         const data = result.data

         // console.log(data)
         if (data === "yes") {
            localStorage.removeItem("auth-token")
            setToken(null)
         }
         // console.log(data)
      } catch (error) {
         console.log(error)
      }
   }

   // All faq
   const Allfaq = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/FAQ/allfaq`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         setAllFAQ(data)
         setProgress(100)
         // console.log(result)
      } catch (error) {
         console.log(error)
      }
   }

   const AddFaq = async (value) => {
      try {
         // console.log(value)
         setProgress(25)
         const result = await axios.post(`${host}/FAQ/addfaq`, value)
         setProgress(50)
         const data = result.data
         setProgress(75)
         setAllFAQ(allFAQ.concat(data))
         setProgress(100)
         toast.success("FAQ add successfully", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("FAQ add error", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      }
   }

   const AllCommitte = async () => {
      try {
         const result = await axios.get(`${host}/Committe/allCommitte`)
         // console.log(result)
         const data = result.data
         // console.log(data)
         setAllCommitte(data)
      } catch (error) {
         console.log(error)
      }
   }


   const allGallery = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/Gallery/AllGallery`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         // console.log(data)
         setAllgallery(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const AddContect = async (value) => {
      try {
         setProgress(25)
         const result = await axios.post(`${host}/contect/addcontect`, value)
         setProgress(100)
         console.log(result)
         toast.success("Thank You & team contect you with in 24 hours", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Request add error", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
         });
      }
   }

   return (
      <AllContext.Provider value={{
         user, setuser, addUser, logIn, show, setshow, Add_News, ShowNews, allNews, /* viewuser */ userNews, setUserNews, detailNews, Add_Event, view_All_Event, event, detail_Event, detailEvent, setdetailEvent, eventjoin, addJob, allJob, alljob, userDetail, userdetail, deleteAccount, AddDiscussion, AllDiscussion, allDiscussionDetail, AddAnswer, AllAnswer, allAnswer, allPoll, AllPoll, Ans1, Ans2, Ans3, Ans4, allans, ratio, findOnePoll, isLogin, token, setToken, AddFaq, Allfaq, allFAQ, AllCommitte, allCommitte, allgallery, allGallery, progress, setProgress
         , AddContect, AllAlumni, allAlumni, AddFriend, conversations, setConversations, deleteNews, deleteEvent, deleteJob, deleteDiscussion, AllNotice, allNotice, downloadNotice, updateUser,hideDetail,Allspeech,allSpeech,sendEmail,resetpassword
      }}>
         {props.children}
      </AllContext.Provider>
   )
}

export default UserState