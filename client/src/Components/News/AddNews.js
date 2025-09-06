import { Formik, Form, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import React, { useState, useContext } from 'react'
import TextField from './TextField'
import './news.css'
import AllContext from '../../context/AllContext'

function AddNews(props) {
   const newscontext = useContext(AllContext)
   const { Add_News } = newscontext
   const [fileName, setFilename] = useState("")
   const [areashow, setareashow] = useState(true)
   const [textArea, setTextArea] = useState("")
   const { onhandleChange} = props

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

   return (
      <div>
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
               image: ""
            }}
            validationSchema={validate}
            onSubmit={(value) => {
               Add_News(value)
               onhandleChange()
            }}

         >
            {formik => (
               <>
                  <h3 className="mt-3 mb-1 font-weight-bold display-4 text-center">Add News</h3>
                  <Form>
                     <TextField className="text_field" label="Title" name="title" type="text" placeholder="Enter the Title" />
                     <TextField className="text_field " label="Url" name="url" type="url" placeholder="Enter the Url" />
                     <TextField className="text_field " label="Channel Name" name="channelname" type="text" placeholder="Enter the ChannelName" />
                     <TextField className="text_field" label="Country" name="country" type="text" placeholder="Enter the Country" />
                     <TextField className="text_field" label="State" name="state" type="text" placeholder="Enter the State" />
                     <TextField className="text_field" label="City" name="city" type="text" placeholder="Enter the City" />
                     <TextField className="text_field" label="Type (default:other)" name="Type" type="text" placeholder="Enter the Type" />
                     {/* <TextField className="text_field" label="Description" name="description" type="textarea" placeholder="Enter the Description" /> */}

                     {/* textarea */}
                     <div>
                        {!areashow && <label className='title' htmlFor="description">Description</label>}
                        <textarea className='text_field mt-3' name="description" id="description" cols="10" rows="10" onFocus={() => setareashow(false)} value={textArea} onChange={(e) => { formik.setFieldValue('description', e.target.value); setTextArea(e.target.value) }} placeholder={areashow ? 'Enter The Description' : ""} style={{ minHeight: "40px" }} ></textarea>
                        <ErrorMessage component='div' name="description" className="newserror" />
                     </div>
                     <div className='' >
                        <label className='title mb-3' style={{ display: "inline-block" }} htmlFor="Uploadimg">Upload News Image</label>
                        <input className={`text_field `} style={{ height: "40px" }} type="file" autoComplete='off' id="Uploadimg" name="image" value={fileName} onChange={(e) => { formik.setFieldValue('image', e.target.files[0]); setFilename(e.target.value) }} />
                        <ErrorMessage component='div' name="image" className="newserror" />
                     </div>
                     <div>
                        <button className='btn mt-3 mx-2' type='submit'  style={{ backgroundColor: "#ffc107" }}>Add News</button>
                        <button className='btn btn-white mt-3 ml-3 mx-2' type='reset' onClick={onhandleChange}>Cancel</button>
                     </div>
                  </Form>
               </>
            )}
         </Formik>
      </div>
   )
}

export default AddNews
