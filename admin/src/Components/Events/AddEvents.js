import { ErrorMessage, /* Field */ Form, Formik } from 'formik'
import React, { useRef, useState, useContext, useEffect } from 'react'
import TextField from './TextField'
import * as Yup from 'yup'
import axios from 'axios'
import AllContext from '../../Context/AllContext'

export default function AddEvents(props) {
   const  {setShowEvent} = props
   const [image, setimage] = useState("")
   const [country, setcountry] = useState("")
   const [countryfeatch, setcountryfeatch] = useState(null)
   const Context = useContext(AllContext)
   const {AddEvent} = Context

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


   return <div>
      <div style={{ overflow: "hidden" }}>
         <div className="row mb-5 box1">
            <div
               className=""
               style={{ width: "40vw", margin: "auto", minWidth: "319px" }}
            >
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
                  onSubmit={(value) => {
                     AddEvent(value);
                     setShowEvent("allevent");
                  }}
               >
                  {(formik) => (
                     <div>
                        <Form>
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

                           <TextField label="Event State : " name="state" type='text' placeholder="Enter Event State" />
                           <TextField label="Event City : " name="city" type='text' placeholder="Enter Event City" />
                           <TextField label="Event URl : " name="url" type='text' placeholder="Enter Event URl" />
                           <TextField label="Event Date : " name="eventdate" type='date' placeholder="Enter Event Date" min={Date.now()} />

                           <div className='mb-3'>
                              <label className='text-secondary' htmlFor="image">Upload Image : </label>
                              <input className={` form-control shadow-none`} type="file" name="image" id="image" onChange={(e) => { formik.setFieldValue('image', e.target.files[0]); setimage(e.target.files[0]) }} />
                              <ErrorMessage component='b' name="image" className="error" />
                           </div>

                           <br />
                           <button
                              className="btn  mt-3 mx-2"
                              type="submit"
                              style={{ backgroundColor: "#ffc107" }}
                           >
                              AddJob
                           </button>
                           <button className="btn btn-primary mt-3 ml-3 mx-2" type="reset">
                              Reset
                           </button>
                        </Form>
                     </div>
                  )}
               </Formik>
            </div>
         </div>
      </div>
   </div>;
}
