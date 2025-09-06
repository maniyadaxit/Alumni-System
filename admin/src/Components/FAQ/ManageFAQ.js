import React, { useState } from 'react'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Button } from '@mui/material';
import { ErrorMessage, Form, Formik } from 'formik';
import * as Yup from 'yup'
import { useContext } from 'react';
import AllContext from '../../Context/AllContext';


export default function ManageFAQ(props) {

   const { handleChange, expanded, setExpanded, value, index } = props
   const [faqanswer, setFAQanswer] = useState("")
   const Context = useContext(AllContext)
   const {AddAnswer , DeleteAnswer}  = Context
   // const index = 1

   
  const validate = Yup.object({
   FAQanswer: Yup.string().required("FAQ Answer are required..."),
 })


   return (
      <div className='my-3 mx-3' style={{ width: "900px" }} >
         <Accordion expanded={expanded === `panel${index}`} onChange={handleChange(`panel${index}`)} style={{ width: "100%" }} /* onClick={() => findOnePoll(value._id)} */ >
            <AccordionSummary
               expandIcon={<ExpandMoreIcon />}
               aria-controls={`panel${index}bh-content`}
               id={`panel${index}bh-header`}
               style={{ backgroundColor: "#ffc107b5" }}

            >
               <Typography><b>{value.FAQ}</b> </Typography>
            </AccordionSummary>
            <AccordionDetails style={{ backgroundColor: "#f1f5f8" }}>
               <p style={{width:"90%",margin:"0px 0px 0px 3%",fontWeight:" bolder",fontSize:"18px"}}>
                 Answer : <span style={{color:"#737373"}}>{value.FAQanswer}</span>
               </p>
               <br />
               <div>
                 
                     <Formik
                        initialValues={
                           {
                              FAQanswer: faqanswer,

                           }
                        }
                        validationSchema={validate}
                        onSubmit={(val) => {
                           AddAnswer(val,value._id)
                           document.getElementById("FAQanswer").value = ""
                        }}
                     >
                        {(formik) => (
                           <div>
                              <Form>
                                 <label htmlFor="FAQanswer">Enter FAQ Answer:</label>
                                 <textarea className='form-control shadow-none' style={{ width: "100%" }} label="Enter FAQanswer : " name="FAQanswer" type='text' placeholder="Enter FAQ Answer" id="FAQanswer"  onChange={(e) => { formik.setFieldValue('FAQanswer', e.target.value); setFAQanswer(e.target.value) }} />
                                 <ErrorMessage component='b' name="FAQanswer" className="error" />
                                 <br />
                                 <div className="text-end">
                                    <Button className="btn  mx-3" type="submit" variant='outlined' >Answer</Button>
                                    <button className="btn btn-warning" type="button" onClick={() => DeleteAnswer(value._id)}  >Delete</button>
                                 </div>
                              </Form>
                           </div>
                        )}
                     </Formik>
               </div>
            </AccordionDetails>
         </Accordion>
      </div >
   )
}
