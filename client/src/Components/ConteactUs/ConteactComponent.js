import { minHeight } from '@mui/system';
import { ErrorMessage, Form, Formik } from 'formik';
import React, { useContext, useState,useRef } from 'react'
import TextField from './TextField';
import './contact.css'
import Fade from 'react-reveal/Fade';
import * as Yup from 'yup'
import AllContext from '../../context/AllContext';

export default function ConteactComponent() {

   const [message, setMessage] = useState("")
   const Context = useContext(AllContext)
   const { AddContect } = Context
   const ref = useRef(null)

   const validate = Yup.object({
      name: Yup.string().required("type are required..."),
      subject: Yup.string().required("topic title are required..."),
      message: Yup.string().required("topic description are required..."),
      mobileno: Yup.string()
         .matches(/^[6-9]\d{9}$/, "please write valid phone number")
         .min(10, "phoneno is too short")
         .required("Phone No is required..."),
      email: Yup.string()
         .matches(
            /^[a-z0-9](\.?[a-z0-9]){5,}@g(oogle)?mail\.com$/,
            "Please Write valid Email"
         )
         .email("Email are not valid")
         .required("Email is required.."),
   })

   return (
      <div className=' container my-5 py-3  d-flex flex-wrap justify-content-around mapcard' style={{ width: "100%", height: "auto" }}>
         <Fade left>
            <div style={{ width: "500px", height: "auto", minHeight: "64vh" }}>
               <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.905157431588!2d72.85031371437198!3d21.23560918606164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f27ee8159e3%3A0xf6defb4d03e81080!2sSutex%20Bank%20College%20of%20Computer%20Applications%20%26%20Science!5e0!3m2!1sen!2sin!4v1646200196978!5m2!1sen!2sin" style={{ border: "0", width: "100%", height: "100%" }} allowFullScreen={true} loading="lazy"></iframe>
            </div>
         </Fade>
         <Fade right>
            {/* <br style={{width:"100%"}}/> */}
            <div style={{ width: "500px", height: "auto" }}>
               <h5 className='text-center text-primary'>Fill This Form...</h5>
               <Formik
                  initialValues={{
                     name: "",
                     email: "",
                     mobileno: "",
                     subject: "",
                     message: message,
                  }}
                  validationSchema={validate}
                  onSubmit={(val) => {
                     AddContect(val)
                     ref.current.click()
                     setMessage(null)
                     // setShow(!show)
                     // console.log(val)
                  }}
               >
                  {formik => (
                     <Form>
                        <TextField label="Enter Name: " name="name" type='text' placeholder="Enter Name :" />
                        <TextField label="Enter email: " name="email" type='email' placeholder="Enter Email :" />
                        <TextField label="Enter mobile no: " name="mobileno" type='pno' placeholder="Enter Mobile No :" />
                        <TextField label="Enter subject: " name="subject" type='text' placeholder="Enter Subject :" />
                        <label htmlFor="message">Enter Message:</label>
                        <textarea className='form-control shadow-none' id="contect"  style={{ width: "100%", height: "auto", maxHeight: "40vh" }} label="Enter Message: " name="message" type='text' placeholder="Enter message" onChange={(e) => { formik.setFieldValue('message', e.target.value); setMessage(e.target.value) }} />
                        <ErrorMessage component='b' name="message" className="error" />
                        <div className="modal-footer">
                           <button className="btn btn-warning" type='submit'  >Submit</button>
                           <button className="btn btn-primary" ref={ref} type='reset'  >Reset</button>
                        </div>
                     </Form>
                  )
                  }
               </Formik>
            </div>
         </Fade>
      </div>

   )
}
