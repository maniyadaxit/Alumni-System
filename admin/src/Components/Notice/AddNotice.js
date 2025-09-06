import { ErrorMessage, Form, Formik } from 'formik';
import React, { useContext, useState } from 'react'
import * as Yup from 'yup'
import AllContext from '../../Context/AllContext';
import './Notice.css'
import TextField from './TextField';

export default function AddNotice({setshowNotice}) {
   const [image, setimage] = useState("")
   const Context = useContext(AllContext)
   const { AddNotice } = Context
   return (
      <div>
         <div style={{ overflow: "hidden" }}>
            <div className="row mb-5 box1">
               <div
                  className=""
                  style={{ width: "40vw", margin: "auto", minWidth: "319px" }}
               >
                  <Formik
                     initialValues={{
                        title: "",
                        content: "",
                        pdf: image,
                     }}
                     onSubmit={(value) => {
                        AddNotice(value);
                        setshowNotice(true)
                     }}
                  >
                     {(formik) => (
                        <div>
                           <Form>
                              <div className='mb-3'>
                                 <TextField label="Enter Notice Title : " name="title" type='text' placeholder="Enter Notice Title" />
                                 <TextField label="Enter Notice Content : " name="content" type='text' placeholder="Enter Notice Content " />
                                 <label className='text-secondary' htmlFor="image">Upload PDF : </label>
                                 <input className={` form-control shadow-none`} type="file" name="pdf" id="pdf" onChange={(e) => { formik.setFieldValue('pdf', e.target.files[0]); setimage(e.target.files[0]) }} />
                                 <ErrorMessage component='b' name="image" className="error" />
                              </div>

                              <br />
                              <button
                                 className="btn  mt-3 mx-2"
                                 type="submit"
                                 style={{ backgroundColor: "#ffc107" }}
                              >
                                 AddNotice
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
