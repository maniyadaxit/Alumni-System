import axios from 'axios'
import React, { useState } from 'react'
import { useHistory } from 'react-router-dom'
import AllContext from '../AllContext'
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { validateYupSchema } from 'formik';
import FileDownload from 'js-file-download';


const host = "http://localhost:8000"


export default function AllState(props) {
   const history = useHistory()
   const [allAdmin, setAllAdmin] = useState([])
   const [detailAdmin, setDetailAdmin] = useState({})
   const [allUser, setAllUser] = useState({})
   const [detailUser, setDetailUser] = useState({})
   const [allCommitte, setAllCommitte] = useState({})
   const [allJob, setAllJob] = useState({})
   const [detailJob, setDetailJob] = useState({})
   const [allNews, setAllNews] = useState({})
   const [detailNews, setDetailNews] = useState({})
   const [allEvents, setAllEvents] = useState({})
   const [detailEvent, setDetailEvent] = useState({})
   const [galleryData, setGalleryData] = useState({})
   const [allPoll, setAllPoll] = useState({})
   const [allans, setallans] = useState(0)
   const [progress, setProgress] = useState(0)
   const [ratio, setratio] = useState([])
   const [allDiscussion, setAllDiscussion] = useState([])
   const [token, settoken] = useState(localStorage.getItem("admintoken"))
   const [allFaq, setAllFaq] = useState([])
   const [yourDetail, setYourDetail] = useState({})
   const [allContect, setAllContect] = useState({})
   const [detailContect, setDetailContect] = useState({})
   const [allNotice, setAllNotice] = useState([])
   const [allSpeech, setAllSpeech] = useState([])
   const [pdfData, setPdfData] = useState([])



   const eventJoin = async (value) => {
      try {
         // console.log(value)
         const result = await axios.get(`${host}/event/eventjoin/${value}`)
         const data = result.data
          setPdfData(data)  
      } catch (error) {
         console.log(error)
      }
   }

   const resetpassword = async (value) => {
      try {
         const result = await axios.put(`${host}/admin/resetpassword`, value)
         // console.log(result.data)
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

   const sendEmail = async (value) => {
      try {
         setProgress(25)
         const result = await axios.post(`${host}/admin/sendEmail`, value)
         setProgress(50)
         console.log(result)
         setProgress(75)
         toast.success("Email send successfully...", {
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
         toast.error("Email send error...", {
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

   const deleteSpeech = async (id) => {
      try {
         console.log(id)
         const result = await axios.delete(`${host}/aboutSpeech/deleteSpeech/${id}`)
         Allspeech()
      } catch (error) {
         console.log(error)
      }
   }

   // get Speech
   const Allspeech = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/aboutSpeech/allSpeech`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         setAllSpeech(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   // add Speech

   const AddSpeech = async (value) => {
      const formdata = new FormData()
      formdata.append("name", value.name)
      formdata.append("image", value.image)
      formdata.append("profession", value.profession)
      formdata.append("speech", value.speech)
      try {
         const result = await axios.post(`${host}/aboutSpeech/addSpeech`, formdata, {
            headers: {
               'content-type': 'multipart/form-data',
            }
         })
         const data = result.data
         // console.log(data)
         Allspeech()
         toast.success("SuccessFully add...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Error add...", {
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

   const blockUser = async (value, id) => {
      try {
         const formData = new FormData()
         formData.append("ban", value)
         // console.log(value)
         const result = await axios.put(`${host}/blockUser/${id}`, formData)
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

   // deleteNotice
   const deleteNotice = async (id) => {
      try {
         const result = await axios.delete(`${host}/notice/deleteNotice/${id}`)
         AllNotice()
      } catch (error) {
         console.log(error)
      }
   }

   // AddNotice
   const AddNotice = async (value) => {
      try {

         setProgress(25)
         const formdata = new FormData()
         formdata.append('title', value.title)
         formdata.append('content', value.content)
         formdata.append('pdf', value.pdf)
         const result = await axios.post(`${host}/notice/addNotice`, formdata, {
            headers: {
               'content-type': 'multipart/form-data',
            }
         })
         setProgress(50)
         const data = result.data
         // console.log(result)
         setProgress(75)
         AllNotice()
         toast.success("SuccessFully notice add...", {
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
         toast.success("Notice add error...", {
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

   // send email
   const sendmail = async (value) => {
      try {
         // console.log(value)
         const result = await axios.post(`${host}/sendmail/mail`, value)
         const data = result.data
         // console.log(data)
         toast.success("Email Send SuccessFully...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Email Not Send...", {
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

   // deleteContect
   const deleteContect = async (value) => {
      try {
         // setProgress(25)
         const result = await axios.delete(`${host}/contect/deleteContect/${value}`)
         // setProgress(50)
         // const data = result.data
         AllContect()
         // setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }



   // All Context
   const AllContect = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/contect/allcontect`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         // console.log(result)
         setAllContect(data)
         setProgress(100)

      } catch (error) {
         console.log(error)
      }
   }

   // update admin
   const updateAdmin = async (value, id) => {
      try {
         // console.log(value)

         if (value.oldpassword !== "" && value.newpassword === "") {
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
         if (value.oldpassword !== "" && value.newpassword !== "" && value.cppassword === "") {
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

         // console.log(value)
         const formData = new FormData()
         formData.append('oldpassword', value.oldpassword)
         formData.append('newpassword', value.newpassword)
         formData.append('image', value.image)
         const result = await axios.put(`${host}/admin/updateAdmin/${id}`, formData, {
            headers: {
               'content-type': 'multipart/form-data',
            }
         })
         // console.log(result)
         toast.success("Update Successfully...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
         AllAdmin()
         yourdetail()
      } catch (error) {
         console.log(error)
         toast.error("Update error...", {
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

   // const yourdetail 
   const yourdetail = async () => {
      try {
         const admintoken = localStorage.getItem('admintoken')
         const result = await axios.get(`${host}/admin/yourdetail/`, {
            headers: {
               'auth-token': admintoken
            }
         })
         const data = result.data[0]
         console.log(data)
         setYourDetail(data)
      } catch (error) {
         console.log(error)
      }
   }


   //isLogin
   const isLogin = async () => {
      try {
         const admintoken = localStorage.getItem('admintoken')
         // console.log(admintoken)

         const result = await axios.get(`${host}/admin/islogin`, {
            headers: {
               'auth-token': admintoken
            }
         })
         const data = result.data
         if (data === "yes") {
            localStorage.removeItem("admintoken")
            settoken(null)
         }
         // console.log(data)
      } catch (error) {
         console.log(error)
      }
   }

   // login admin
   const loginAdmin = async (value) => {
      try {
         const result = await axios.post(`${host}/admin/login`, value)
         const data = result.data
         localStorage.setItem("admintoken", data)
         settoken(localStorage.getItem("admintoken"))
         toast.success("Login Successfully...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Plz try with valid user...", {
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

   //TODO:Show All Admin
   const AllAdmin = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/admin/showAdmin`)
         setProgress(50)
         const data = await result.data
         setProgress(75)
         // console.log(data)
         setAllAdmin(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const AddAdmin = async (value) => {
      try {
         setProgress(25)
         const formdata = new FormData()
         formdata.append('fullname', value.name)
         formdata.append('image', value.image)
         formdata.append('email', value.email)
         formdata.append('password', value.password)
         const result = await axios.post(`${host}/admin/singup`, formdata, {
            headers: {
               'content-type': 'multipart/form-data',
            }
         })
         setProgress(50)
         const data = result.data
         // console.log(data[0])
         // console.log(allAdmin)
         // setAllAdmin(allAdmin.concat(data))
         setProgress(75)
         AllAdmin()
         setTimeout(() => {
            setProgress(100)
         }, 100);
         toast.success("SuccessFully Admin Add...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Admin not add...", {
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
   const FindByAdminUsingId = async (value) => {
      try {
         // console.log(value)
         //   findAdminUsingId
         setProgress(25)
         const result = await axios.get(`${host}/admin/findAdminUsingId/${value}`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         // console.log(data[0])
         setProgress(100)
         setDetailAdmin(data[0])
      } catch (error) {
         console.log(error)
      }
   }

   const deleteAdmin = async (value) => {
      try {
         const result = await axios.delete(`${host}/admin/delete/${value}`)
         // console.log(result)
         isLogin()
         AllAdmin()
         toast.success('delete successfully', {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Delete error ...", {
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

   const Alluser = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/showusers`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         setAllUser(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const FindUserById = async (value) => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/findUserUsingId/${value}`)
         setProgress(50)
         const data = result.data[0]
         setProgress(75)
         setDetailUser(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }
   const deleteUser = async (value) => {
      try {
         setProgress(25)
         const result = await axios.delete(`${host}/deleteuser/${value}`)
         setProgress(50)
         const data = result.data
         // console.log(data)
         setProgress(75)
         Alluser()
         AllJob()
         AllNews()
         setProgress(100)
         toast.success('delete successfully', {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error('Delete error', {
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

   const deletePandingUser = async (value) => {
      try {
         const result = await axios.delete(`${host}/deletePandingUser/${value}`)
         Alluser()
         toast.success('delete successfully', {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         toast.error('Delete error', {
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

   const updateUserState = async (value) => {
      try {
         const result = await axios.put(`${host}/updateuserstatus/${value}`)
         // console.log(result)
         Alluser()
         toast.success('Accept successfully', {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error('Accept error', {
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

   // TODO: Committe

   const AllCommitte = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/Committe/allCommitte`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         // console.log(data)
         setAllCommitte(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const Addcommitte = async (value) => {
      try {
         const formdata = new FormData()
         formdata.append('teachername', value.name)
         formdata.append('image', value.image)
         formdata.append('post', value.post)

         const result = await axios.post(`${host}/Committe/addCommitte`, formdata, {
            headers: {
               'content-type': 'multipart/form-data',
            }
         })
         const data = result.data
         // console.log(data)
         AllCommitte()
         toast.success("Committe Add Successfully...", {
            position: "top-center",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });

      } catch (error) {
         toast.success("Committe Not Add... ", {
            position: "top-center",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
         console.log(error)
      }
   }

   const DeleteCommitte = async (id) => {
      try {
         setProgress(25)
         const result = await axios.delete(`${host}/Committe/deleteCommitte/${id}`)
         setProgress(50)
         const data = result.data
         // console.log(data)
         setProgress(75)
         AllCommitte()
         // console.log(result)
         toast.success('delete successfully...', {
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
         toast.error('delete error...', {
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

   //Add job

   const AddJob = async (value) => {
      setProgress(25)
      const formdata = new FormData()
      const url = value.joburl == "" ? "Url are not define" : value.joburl
      formdata.append('jobtitle', value.jobtitle)
      formdata.append('companyname', value.companyname)
      formdata.append('jobdesignation', value.jobdesignation)
      formdata.append('country', value.country)
      formdata.append('state', value.state)
      formdata.append('city', value.city)
      formdata.append('jobdescription', value.jobdescription)
      formdata.append('jobimage', value.jobimage)
      formdata.append('joburl', url)
      formdata.append('lastdate', value.lastdate)
      const admintoken = localStorage.getItem("admintoken")
      try {
         const result = await axios.post(`${host}/job/addJob`, formdata, {
            headers: {
               'Content-Type': 'multipart/form-data',
               'auth-token': admintoken
            }
         })
         setProgress(50)
         const data = result.data
         setProgress(75)
         console.log(data)
         AllJob()
         setProgress(100)
         toast.success('Add Job successfully...', {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
         // console.log(data)
      } catch (error) {
         console.log(error)
         toast.success('Add job error...', {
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

   const AllJob = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/job/alljob`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         setAllJob(data)
         setProgress(100)

      } catch (error) {
         console.log(error)

      }
   }

   const FindJobById = async (value) => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/job/findJobById/${value}`)
         setProgress(50)
         const data = result.data[0]
         setProgress(75)
         setDetailJob(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }
   const FindJobUserById = async (value) => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/job/viewuser/${value}`)
         setProgress(50)
         const data = result.data[0]
         setProgress(75)
         // console.log(data)
         setDetailUser(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const deleteJobById = async (value) => {
      try {
         // console.log(value)
         const result = await axios.delete(`${host}/job/deletejob/${value}`)
         const data = result.data
         AllJob()
         toast.success('delete job successfully...', {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         toast.success('delete job error...', {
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

   const AddNews = async (value) => {
      try {
         setProgress(25)
         const admintoken = localStorage.getItem("admintoken")
         setProgress(50)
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
         const result = await axios.post(`${host}/News/addNews`, formData, {
            headers: {
               'Content-Type': 'multipart/form-data',
               'auth-token': admintoken
            }
         })
         setProgress(75)
         // console.log(result)
         const data = await result.data.result
         AllNews()
         const message = await result.data.message
         setProgress(100)
         toast.success("Successfully News Add", {
            position: "top-center",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         toast.error("Server Error...", {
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

   const AllNews = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/News/allnews`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         //   console.log(result)
         setAllNews(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const FindNewsById = async (value) => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/News/detailnews/${value}`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         setDetailNews(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const deleteNewsById = async (value) => {
      try {
         const result = await axios.delete(`${host}/News/deletenews/${value}`)
         const data = result.data
         AllNews()
         toast.success("SuccessFully Deleted...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Delete Error...", {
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

   const FindNewsUserById = async (value) => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/News/viewuser/${value}`)
         setProgress(50)
         const data = result.data[0]
         setProgress(75)
         setDetailUser(data)
         setProgress(100)
         // console.log(result)
      } catch (error) {
         console.log(error)
      }
   }

   // TODO: All events
   const AllEvent = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/event/allevent`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         // console.log(result)
         setAllEvents(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const FindEventById = async (value) => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/event/detailevent/${value}`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         // console.log(data)
         setDetailEvent(data)
         setProgress(100)

      } catch (error) {
         console.log(error)
      }
   }

   const FindEventUserById = async (value) => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/event/userdetail/${value}`)
         setProgress(50)
         // console.log(result)
         const data = result.data[0]
         setProgress(75)
         setDetailUser(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const AddEvent = async (value) => {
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
         const admintoken = localStorage.getItem("admintoken")
         const result = await axios.post(`${host}/event/addevent`, formDate, {
            headers: {
               'Content-Type': 'multipart/form-data',
               'auth-token': admintoken
            }
         })
         setProgress(50)
         const data = await result.data
         setProgress(75)
         AllEvent()
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const deleteEventById = async (value) => {
      try {
         setProgress(25)
         const result = await axios.delete(`${host}/event/deleteevent/${value}`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         AllEvent()
         setProgress(100)
         toast.success("SuccessFully Deleted...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Event Deleted Error...", {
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

   const updateEventById = async (value) => {
      try {
         setProgress(25)
         const result = await axios.put(`${host}/event/activeEvent/${value}`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         AllEvent()
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   // TODO: Gallery

   const All_Gallery = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/Gallery/AllGallery`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         // console.log(result)
         setGalleryData(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const Add_Gallery = async (value) => {
      try {
         // setProgress(25)
         // console.log(value.image)
         const admintoken = localStorage.getItem("admintoken")
         const formdata = new FormData()
         formdata.append("image", value.image)
         setProgress(50)
         const result = await axios.post(`${host}/Gallery/addImage`, formdata, {
            headers: {
               'Content-Type': 'multipart/form-data',
               'auth-token': admintoken
            }
         })
         // setProgress(75)
         const data = result.data
         // console.log(data)
         All_Gallery()
         // setProgress(100)
         toast.success("Successfully Add...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Add Error...", {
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

   const removeGallery = async (value) => {
      try {
         // setProgress(25)
         const result = await axios.delete(`${host}/Gallery/deleteGallery/${value}`)
         // setProgress(50)
         const data = result.data
         // setProgress(75)
         // console.log(data)
         All_Gallery()
         // setProgress(100)
         toast.success("Delete Successfull...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Delete error...", {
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

   // Add Poll
   const AddPoll = async (value) => {
      try {
         setProgress(25)
         const result = await axios.post(`${host}/Poll/addPoll`, value)
         setProgress(50)
         // console.log(result)
         AllPoll()
         setProgress(100)
         toast.success("Add Successfull...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Add error...", {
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

   // AllPoll
   const AllPoll = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/Poll/allPoll`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         setAllPoll(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }


   const findOnePoll = async (value) => {
      try {
         const result = await axios.get(`${host}/Poll/findOne/${value}`)
         const data = result.data
         setallans(data[0].AllAns)
         setratio([data[0].Ans1, data[0].Ans2, data[0].Ans3, data[0].Ans4])
         // console.log(allans)
         // console.log(ratio)
         // console.log(value)
      } catch (error) {
         console.log(error)
      }

   }

   const deletePoll = async (value) => {
      try {
         setProgress(25)
         const result = await axios.delete(`${host}/Poll/deleteOne/${value}`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         AllPoll()
         setProgress(100)
         toast.success("Delete Successfull...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Delete error...", {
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

   // All discussion
   const AllDiscussion = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/discussion/AllDiscussion`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         // console.log(data)
         setAllDiscussion(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const deleteDiscussion = async (index) => {
      try {
         // console.log(index)
         setProgress(25)
         const result = await axios.delete(`${host}/discussion/deleteDiscussion/${index}`)
         setProgress(50)
         // const data = result.data
         // console.log(data)
         setProgress(75)
         AllDiscussion()
         setProgress(100)
         // setAllDiscussion(data)
         toast.success("Remove Successfull...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.success("Remove Error...", {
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

   const AddDiscussion = async (value) => {
      try {
         const result = await axios.post(`${host}/discussion/AddDiscussion`, value, {
            headers: {
               'auth-token': localStorage.getItem('admintoken')
            }
         })
         const data = result.data
         // console.log(data)
         //   setAllDiscussionDetail(allDiscussionDetail.concat(data))
         AllDiscussion()
         toast.success("Add Successfull...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Add Error...", {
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


   const AllFaq = async () => {
      try {
         setProgress(25)
         const result = await axios.get(`${host}/FAQ/allfaq`)
         setProgress(50)
         const data = result.data
         setProgress(75)
         setAllFaq(data)
         setProgress(100)
      } catch (error) {
         console.log(error)
      }
   }

   const AddAnswer = async (value, id) => {
      try {
         setProgress(35)
         // console.log(value);
         // console.log(id);
         const result = await axios.put(`${host}/FAQ/addanswer/${id}`, value)
         setProgress(65)
         // console.log(result)
         AllFaq()
         setProgress(100)
         toast.success("Add successfully...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Add Error...", {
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

   const DeleteAnswer = async (id) => {
      try {
         setProgress(25)
         const result = await axios.put(`${host}/FAQ/deletefaq/${id}`)
         setProgress(50)
         AllFaq()
         setProgress(100)
         toast.success("Delete successfully...", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
         });
      } catch (error) {
         console.log(error)
         toast.error("Delete Error...", {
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

   return (
      <AllContext.Provider value={{ token, settoken, loginAdmin, AllAdmin, allAdmin, AddAdmin, FindByAdminUsingId, detailAdmin, deleteAdmin, Alluser, allUser, FindUserById, detailUser, deleteUser, updateUserState, Addcommitte, AllCommitte, allCommitte, DeleteCommitte, AddJob, AllJob, allJob, FindJobById, detailJob, FindJobUserById, deleteJobById, AddNews, AllNews, allNews, FindNewsById, detailNews, deleteNewsById, FindNewsUserById, AllEvent, allEvents, FindEventById, detailEvent, FindEventUserById, AddEvent, deleteEventById, updateEventById, Add_Gallery, galleryData, All_Gallery, removeGallery, AddPoll, AllPoll, allPoll, findOnePoll, allans, ratio, deletePoll, progress, setProgress, isLogin, AllDiscussion, allDiscussion, deleteDiscussion, AddDiscussion, AllFaq, allFaq, AddAnswer, DeleteAnswer, yourdetail, yourDetail, updateAdmin, allContect, AllContect, detailContect, deleteContect, sendmail, AddNotice, AllNotice, allNotice, deleteNotice, downloadNotice, blockUser, AddSpeech, Allspeech, allSpeech, deleteSpeech, sendEmail, resetpassword, deletePandingUser, eventJoin, pdfData }}>
         {props.children}
      </AllContext.Provider>
   )
}