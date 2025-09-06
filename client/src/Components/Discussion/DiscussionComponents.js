import { ErrorMessage, Form, Formik } from 'formik'
import React, { useContext, useEffect, useRef, useState } from 'react'
import TextField from './TextField'
import './textfield.css'
import * as Yup from 'yup'
import AllQuestions from './AllQuestions'
import { Accordion } from 'react-bootstrap'
import AllContext from '../../context/AllContext'
import '../../index.css'
import axios from 'axios'

export default function DiscussionComponents() {
   const Context = useContext(AllContext)
   const { AddDiscussion, AllDiscussion, allDiscussionDetail, } = Context
   const ref = useRef(null)
   const [form, setForm] = useState(false)
   const [topic, setTopic] = useState(false)
   const onhandleChange = () => {
      setForm(!form)
      ref.current.click()
   }
   const [searchTerm2, setSearchTerm2] = useState("")
   const [country, setcountry] = useState("")
   const [countryfeatch, setcountryfeatch] = useState(null);
   const [expanded, setExpanded] = React.useState(false);
   // console.log("search term",searchTerm2)
   const countryfatch = () => {
      document.getElementById("country").innerHTML = countryfeatch
   }

   const handleChange = (panel) => (event, isExpanded) => {
      setExpanded(isExpanded ? panel : false);
   };


   useEffect(() => {
      async function fetchData() {
         const result = await axios.get("https://restcountries.com/v3.1/all")
         const data = await result.data
         let output = ""
         data.map(
            (value) => (
               output += `<option>${value.name.common}</option>`
            ))
         setcountryfeatch(output)

      }
      fetchData()
      AllDiscussion()
   }, [])


   const validate = Yup.object({
      type: Yup.string().required("type are required..."),
      topictitle: Yup.string().required("topic title are required..."),
      describetopic: Yup.string().required("topic description are required...")
   })

   return (
      <>
         <div className='newsbox discussion'>
            <div className='text-center Add_News' >
               <h1>Ask Your Questions</h1>
               <p>Question makes you perfect
               </p>
               {localStorage.getItem('auth-token') && <i title="Add Events" className={`fas fa-plus-circle  ${form && "text-warning"}`} onClick={onhandleChange} role="button" style={{ fontSize: "2em", cursor: "pointer" }}></i>}
            </div>
         </div>
         <button type="button" className="btn btn-primary" ref={ref} data-toggle="modal" data-target="#exampleModalCenter" style={{ display: "none" }}>
         </button>

         <div className="modal fade " id="exampleModalCenter" tabIndex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered" role="document">
               <div className="modal-content">
                  <div className="modal-header">
                     <h4 className="modal-title" id="exampleModalLongTitle">Add Questions</h4>
                     <button type="button" onClick={() => { setForm(!form) }} className="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                     </button>
                  </div>
                  <div className="modal-body">
                     <Formik
                        initialValues={
                           {
                              type: "",
                              topictitle: "",
                              describetopic: ""

                           }
                        }
                        validationSchema={validate}
                        onSubmit={(value) => { AddDiscussion(value) }}
                     >
                        {formik => (
                           <Form>
                              {/* <TextField label="Enter Question Type(e.g.:- html,css,js etc...): " name="type" type='text' placeholder="Enter Question Type (e.g.:- html,css,js etc...)" /> */}

                              <div className='mb-3' >
                                 <label htmlFor="type">Select  Question Type</label>
                                 <select className='form-control shadow-none' style={{ backgroundColor: "#f0f0ff" }} name="type" id="type" value={country} onChange={(e) => {
                                    formik.setFieldValue('type', e.target.value); setcountry(e.target.value)
                                 }}  >
                                    <option >Technical</option>
                                    <option >Social</option>
                                    <option >Bussiness</option>
                                    <option >Entertainment</option>
                                    <option >Other</option>
                                 </select>
                                 <ErrorMessage component='b' name="type" className="error" />
                              </div>

                              <TextField label="Topic Title :" name="topictitle" type='text' placeholder="Enter topic title" />


                              <label htmlFor="describetopic">Describe Topic:</label>
                              <textarea className='form-control shadow-none' style={{ width: "100%" }} abel="Enter Question Type(e.g.:- html,css,js etc...): " name="describetopic" type='text' placeholder="Describe Topic" onChange={(e) => { formik.setFieldValue('describetopic', e.target.value); setTopic(e.target.value) }} />
                              <ErrorMessage component='b' name="describetopic" className="error" />


                              <div className="modal-footer">
                                 <button className="btn btn-warning" onClick={() => { setForm(!form); ref.current.click() }} type='submit' >Submit</button>
                                 <button className="btn btn-primary" onClick={() => { setForm(!form); ref.current.click() }} type="reset" >cancel</button>
                              </div>
                           </Form>
                        )

                        }
                     </Formik>

                  </div>

               </div>
            </div>

         </div>
         <div style={{ width: "100%", minHeight: "100vh" }}>
            <div className='mb-3' style={{ width: "296px", margin: "auto" }}  >
               <label htmlFor="searchTerm2">Search  Question Type</label>
               <select className='form-control shadow-none' style={{ backgroundColor: "#f0f0ff" }} name="searchTerm2" id="searchTerm2" value={searchTerm2} onChange={(e) => {
                  // console.log("search term",e.target.value)
                setSearchTerm2(e.target.value)
               }} >
                  <option >Other</option>
                  <option >Technical</option>
                  <option >Social</option>
                  <option >Bussiness</option>
                  <option >Entertainment</option>
               </select>
            </div>
            <div>
               {
                  allDiscussionDetail.length > 0 ? allDiscussionDetail.filter(value => {
                     if (searchTerm2 === "" || searchTerm2 === "Other")
                        return value
                     else if (value.questiontype.includes(searchTerm2))
                        return value
                  }).map((value, index) => {
                     return  <AllQuestions value={value} key={value._id} index={index} expanded={expanded} handleChange={handleChange} />
                  }) : <h3 className='text-center mt-5' >Discussion are not available...!</h3>
               }
            </div>
         </div>
      </>
   )
}
