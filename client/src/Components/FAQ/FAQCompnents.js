import { Accordion } from '@mui/material'
import { Form, Formik } from 'formik'
import React, { useContext, useEffect, useRef, useState } from 'react'
import * as Yup from 'yup'
import AllContext from '../../context/AllContext'
import AllFaq from './AllFaq'
import TextField from './TextField'

export default function FAQCompnents() {


   const Context = useContext(AllContext)
   const { AddFaq, allFAQ,Allfaq } = Context
   const [form, setForm] = useState(false)
   const ref = useRef(null)
   // const [topic, setTopic] = useState(false)


   const [expanded, setExpanded] = React.useState(false);

   const handleChange = (panel) => (event, isExpanded) => {
      setExpanded(isExpanded ? panel : false);
   };

   const onhandleChange = () => {
      setForm(!form)
      ref.current.click()
   }
   const validate = Yup.object({
      FAQ: Yup.string().required("FAQ are required...!"),

   })

   useEffect(() => {
      Allfaq()
   }, [])
   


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
                              FAQ: "",

                           }
                        }
                        validationSchema={validate}
                        onSubmit={(value) =>
                            AddFaq(value)
                            
                        }
                     >
                        {formik => (
                           <Form>
                              <TextField label="Enter FAQ: " name="FAQ" type='text' placeholder="Enter Your FAQ:" />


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
         <div style={{ width: "100%", minHeight: "100vh",marginBottom:"5%" }}>
            <div>
               {
                  allFAQ.length > 0 ? allFAQ.map((value, index) => {
                     return value.FAQanswer!=="" && <AllFaq value={value} key={value._id} index={index} expanded={expanded} handleChange={handleChange} />
                  }) : <h3 className='text-center mt-5' >FAQ's are not available...!</h3>
               }
            </div>
         </div>
      </>
   )
}
