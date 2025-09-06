import { ErrorMessage, /* Field */ Form, Formik } from 'formik'
import React, { useRef, useState, useContext, useEffect } from 'react'
import TextField from './TextField'
import * as Yup from 'yup'
import axios from 'axios'
import AllContext from '../../context/AllContext'


export default function AddEvents() {
   const context = useContext(AllContext)
   const { Add_Event } = context
   const [image, setimage] = useState("")
   const [country, setcountry] = useState("")
   const [countryfeatch, setcountryfeatch] = useState(null)
   // const { onhandleChange} = props
   const ref = useRef(null)
   const [form, setForm] = useState(false)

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
      // eslint-disable-next-line  
   }, []);

   const countryfatch = () => {
      document.getElementById("country").innerHTML = countryfeatch
   }

   const onhandleChange = () => {
      setForm(!form)
      ref.current.click()
   }
   const handelSubmit = (value) => {
      Add_Event(value)
   }

   const validate = Yup.object({
      eventtitle: Yup.string().required("Title are required..."),
      eventdate: Yup.date().required("Date are require..."),
      url: Yup.string().matches(/[-a-zA-Z0-9@:%._~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_.~#?&//=]*)/, 'pleasr write valid url'),
      country: Yup.string().required("Country name are required..."),
      state: Yup.string().required("State name are rrequired..."),
      city: Yup.string().required("City name are rrequired..."),
      description: Yup.string().required("Description are required..."),
      image: Yup.string().required("Image are required...")
   })
   return (
      <>
         <div>
            <div className='newsbox'>
               <div className='text-center Add_News' >
                  <h1>All Event Archive</h1>
                  <p>Alumni Needs enables you to harness the power of your alumni network. Whatever may be the need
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
                        <h4 className="modal-title" id="exampleModalLongTitle">Add Event</h4>
                        <button type="button" onClick={() => { setForm(!form) }} className="close" data-dismiss="modal" aria-label="Close">
                           <span aria-hidden="true">&times;</span>
                        </button>
                     </div>
                     <Formik
                        initialValues={{
                           eventdate: "",
                           eventtitle: "",
                           description: "",
                           country: "",
                           state: "",
                           city: "",
                           image: image,
                           url: ""
                        }}
                        validationSchema={validate}
                        onSubmit={(value) => handelSubmit(value)}
                     >


                        {formik => (
                           <Form>
                              <div className="modal-body">
                                 <TextField label="Event Title : " name="eventtitle" type='text' placeholder="Enter Event Title" />
                                 <TextField label="Description : " name="description" type='text' placeholder="Enter Event description" />

                                 {/* TODO: Contry */}
                                 <div className='mb-3' >
                                    <label htmlFor="country">Select Country</label>
                                    <select className='form-control shadow-none' style={{ backgroundColor: "#f0f0ff" }} name="country" id="country" value={country} onChange={(e) => {
                                       formik.setFieldValue('country', e.target.value); setcountry(e.target.value)
                                    }} onClick={countryfatch} >
                                       <option >--please select event--</option>
                                    </select>
                                    <ErrorMessage component='b' name="country" className="error" />
                                 </div>
                                 {/* <TextField label="Country : " name="country" type='text' placeholder="Enter Event Country" /> */}
                                 <TextField label="Event State : " name="state" type='text' placeholder="Enter Event State" />
                                 <TextField label="Event City : " name="city" type='text' placeholder="Enter Event City" />
                                 <TextField label="Event URl : " name="url" type='text' placeholder="Enter Event URl" />
                                 <TextField label="Event Date : " name="eventdate" type='date' placeholder="Enter Event Date" min={Date.now()} />
                                 {/* <button className='btn btn-warning' type="submit"></button>
                                 <button className='btn btn-light'  type="reset"></button> */}



                                 <div className='mb-3'>
                                    <label htmlFor="image">Upload Image : </label>
                                    <input className={` form-control shadow-none`} type="file" name="image" id="image" onChange={(e) => { formik.setFieldValue('image', e.target.files[0]); setimage(e.target.files[0]) }} />
                                    <ErrorMessage component='b' name="image" className="error" />
                                 </div>
                              </div>
                              <div className="modal-footer">
                                 <button className="btn btn-warning" onClick={() => { setForm(!form); ref.current.click() }} type='submit' >Submit</button>
                                 <button className="btn btn-primary" onClick={() => { setForm(!form); ref.current.click() }} type="reset" >cancel</button>
                              </div>
                           </Form>
                        )}
                     </Formik>
                  </div>
               </div>
            </div>
         </div>

      </>
   )
}
