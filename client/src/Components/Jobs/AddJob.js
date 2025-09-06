import axios from 'axios';
import { ErrorMessage, Form, Formik } from 'formik';
import React, { useRef, useState, useEffect, useContext } from 'react';
import TextField from './TextField';
import * as Yup from 'yup'
import AllContext from '../../context/AllContext';

export default function AddJob() {

   const context = useContext(AllContext);
   const {addJob} = context

   const ref = useRef(null);
   const [country, setcountry] = useState("")
   const [image, setimage] = useState("")
   const [countryfeatch, setcountryfeatch] = useState(null);

   useEffect(()=>{
      async function fetchData(){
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
      // eslint-disable-next-line  
   }, []);

   const countryfatch = () => {
      document.getElementById("country").innerHTML = countryfeatch
   }

   // validation
   const validation = Yup.object({
      jobtitle: Yup.string().required("Job title are require..."),
      jobdesignation: Yup.string().required("Job designation are require..."),
      companyname: Yup.string().required("company name are require..."),
      country: Yup.string().required("country are require..."),
      state: Yup.string().required("state are require..."),
      city: Yup.string().required("city are require..."),
      jobdescription: Yup.string().required("job description are require..."),
      image: Yup.string().required("image are require..."),
      lastdate: Yup.date().required("lastdate are require..."),
      joburl: Yup.string().matches(/[-a-zA-Z0-9@:%._~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_.~#?&//=]*)/, 'pleasr write valid url').required("please enter url...")
   })

   return <div>
      <div className='newsbox'>
         <div className='text-center Add_News' >
            <h1>All Jobs Archive</h1>
            <p>Alumni Needs enables you to harness the power of your alumni network. Whatever may be the need
            </p>
            {localStorage.getItem('auth-token') && <i title="Add JObs" className={`fas fa-plus-circle`} role="button" onClick={() => ref.current.click()} style={{ fontSize: "2em", cursor: "pointer" }}></i>}
         </div>
      </div>

      <button type="button" className="btn btn-primary" ref={ref} data-toggle="modal" data-target="#jobModalCenter" style={{ display: "none" }} >
      </button>

      {/* <!-- Modal --> */}
      <div className="modal fade" id="jobModalCenter" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
         <div className="modal-dialog">
            <div className="modal-content">
               <div className="modal-header">
                  <h4 className="modal-title">Add Job</h4>
                  {/* <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button> */}
                  <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                     <span aria-hidden="true">&times;</span>
                  </button>
               </div>
               <Formik
                  initialValues={{
                     jobtitle: "",
                     jobdesignation: "",
                     companyname: "",
                     country: "",
                     state: "",
                     city: "",
                     jobdescription: "",
                     image:image,
                     joburl: "",
                     lastdate: ""
                  }}
                  validationSchema={validation}
                  onSubmit={(value) => {
                     addJob(value)
                     document.getElementById("jobtitle").value=""
                     document.getElementById("jobdesignation").value=""
                     document.getElementById("companyname").value=""
                     document.getElementById("city").value=""
                     document.getElementById("state").value=""
                     document.getElementById("country").value=""
                     document.getElementById("jobdescription").value=""
                     document.getElementById("image").value=""
                     document.getElementById("joburl").value=""
                     document.getElementById("lastdate").value=""
                     ref.current.click()
                  }}
               >
                  {formik => (
                     <Form>
                        <div className="modal-body">

                           {/* job title */}
                           <TextField label="Job Title : " id="jobtitle" name="jobtitle" type="text" placeholder="Enter Job Title" />
                           {/* job designation */}
                           <TextField label="Job Designation : " id="jobdesignation" name="jobdesignation" type="text" placeholder="Enter Job Designation" />
                           {/* company name */}
                           <TextField label="Company Name: " name="companyname" id="companyname"  type="text" placeholder="Enter Company Name" />
                           {/* country */}
                           <div className='mb-3' >
                              <label htmlFor="country">Select Country</label>
                              <select className='form-control shadow-none' style={{ backgroundColor: "#f0f0ff"  }} name="country" id="country" value={country} onChange={(e) => {
                                 formik.setFieldValue('country', e.target.value); setcountry(e.target.value)
                              }} onClick={countryfatch} >
                                 <option >--please select event--</option>
                              </select>
                              <ErrorMessage component='b' name="country" className="error" />
                           </div>
                           {/* state */}
                           <TextField label="State: " name="state" id="state" type="text" placeholder="Enter State" />
                           {/* city */}
                           <TextField label="City: " name="city" id="city" type="text" placeholder="Enter City" />
                           {/* job description */}
                           <TextField label="Job Descriptions: " name="jobdescription" id="jobdescription" type="text" placeholder="Enter Job Description" />
                           {/* image */}
                           <div className='mb-3'>
                              <label htmlFor="image">Upload Image : </label>
                              <input className={` form-control shadow-none`} type="file" name="image" id="image" onChange={(e) => { formik.setFieldValue('image', e.target.files[0]); setimage(e.target.files[0]) }} />
                              <ErrorMessage component='b' name="image" className="error" />
                           </div>
                           {/* joburl */}
                           <TextField label="Job Url: "  name="joburl" id="joburl" type="text" placeholder="Enter Job Url" />
                           {/* last date */}
                           <TextField label="Last Date: " name="lastdate" id="lastdate" type="date" placeholder="Enter last Date" />
                        </div>
                        <div className="modal-footer">
                           <button className="btn btn-warning" type='submit' >Submit</button>
                           <button className="btn btn-primary" onClick={() => { ref.current.click() }} type="reset" >cancel</button>
                        </div>
                     </Form>
                  )}
               </Formik>
            </div>
         </div>
      </div>

   </div>
}
