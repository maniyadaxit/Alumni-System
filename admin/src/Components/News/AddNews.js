import { Formik, Form, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import React, { useState, useContext, useEffect } from 'react'
import TextField from './TextField'
import axios from 'axios';
import AllContext from '../../Context/AllContext';


function AddNews(props) {
   const {setShowNews} = props
   const [image, setimage] = useState();
   const [country, setcountry] = useState("")
   const [countryfeatch, setcountryfeatch] = useState(null);
   const Context = useContext(AllContext)
   const {AddNews} = Context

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
      title: Yup.string().required("Title are required..."),
      url: Yup.string().matches(/[-a-zA-Z0-9@:%._~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_.~#?&//=]*)/, 'pleasr write valid url'),
      channelname: Yup.string(),
      country: Yup.string().required("Country name are required..."),
      state: Yup.string().required("State name are rrequired..."),
      city: Yup.string().required("City name are rrequired..."),
      description: Yup.string().required("Description are required..."),
      image: Yup.string().required("Image are required...")
   })

   return (<div>
      <div style={{ overflow: "hidden" }}>
         <div className="row mb-5 box1">
            <div
               className=""
               style={{ width: "40vw", margin: "auto", minWidth: "319px" }}
            >
               <Formik
                  initialValues={{
                     title: "",
                     url: "",
                     channelname: "",
                     country: "",
                     state: "",
                     city: "",
                     description: "",
                     Type: "",
                     image: image
                  }}
                  validationSchema={validate}
                  onSubmit={(value) => {
                     AddNews(value)
                     setShowNews(true)
                  }}

               >
                  {formik => (
                     <div>
                        <Form>
                           <TextField label="Enter News Title:" name="title" type="text" placeholder="Enter News Title" />
                           <TextField label="Enter News Description:" name="description" type="text" placeholder="Enter News Description" />
                           <TextField label="Url" name="url" type="url" placeholder="Enter the Url" />
                           <TextField label="Channel Name" name="channelname" type="text" placeholder="Enter the ChannelName" />
                           <div className='mb-3' >
                              <label className='text-secondary' htmlFor="country">Select Country</label>
                              <select className='form-control shadow-none' style={{ backgroundColor: "#f0f0ff" }} name="country" id="country" value={country} onChange={(e) => {
                                 formik.setFieldValue('country', e.target.value); setcountry(e.target.value)
                              }} onClick={countryfatch} >
                                 <option >--please select Country--</option>
                              </select>
                              <ErrorMessage component='b' name="country" className="error" />
                           </div>
                           <TextField label="State" name="state" type="text" placeholder="Enter the State" />
                           <TextField label="City" name="city" type="text" placeholder="Enter the City" />
                           <TextField label="Type (default:other)" name="Type" type="text" placeholder="Enter the Type" />  {/* image */}
                           <div className="mb-3">
                              <label className="text-secondary" htmlFor="image">Upload Image : </label>
                              <input
                                 className={` form-control shadow-none`}
                                 type="file"
                                 name="image"
                                 id="image"
                                 onChange={(e) => {
                                    formik.setFieldValue("image", e.target.files[0]);
                                    setimage(e.target.files[0]);
                                 }}
                              />
                              <ErrorMessage
                                 component="b"
                                 name="image"
                                 className="error"
                              />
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
   </div>
   )
}

export default AddNews
