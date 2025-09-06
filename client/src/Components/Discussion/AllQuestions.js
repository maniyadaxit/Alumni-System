import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Button } from '@mui/material';
import TextField from './TextField';
import { ErrorMessage, Form, Formik } from 'formik'
import AllContext from '../../context/AllContext'
import Allanswer from './Allanswer';
import './textfield.css'
import Fade from 'react-reveal/Fade';

export default function AllQuestions(props) {

   const Context = React.useContext(AllContext)
   const { AddAnswer, AllAnswer, allAnswer } = Context
   const [answer, setAnswer] = React.useState("")
   const [show, setShow] = React.useState(false)
   const [showans, setShowAns] = React.useState(false)
   const { value, index, handleChange, expanded } = props


   React.useEffect(() => {
      AllAnswer(value._id)
   }, [])


   return (
      <Fade left>
         <div className='my-5 discussionComponent' style={{ margin: "auto" }}>
            <div className='mb-1'>
               <span className='mx-3'>({index + 1})</span><img src={`http://localhost:8000/public/images/user/${value.userimage}`} alt="" style={{ width: "45px", height: "45px", borderRadius: "100%" }} />
               <p className='mx-3' style={{ display: "inline-block" }}>{value.username.toUpperCase()}</p>
            </div>
            <Accordion expanded={expanded === `panel${index}`} onChange={handleChange(`panel${index}`)} style={{ width: "100%" }} onClick={() => AllAnswer(value._id)}>
               <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls={`panel${index}bh-content`}
                  id={`panel${index}bh-header`}
                  style={{ backgroundColor: "rgb(178 193 243 / 64%)", borderLeft: "10px solid #485a98" }}

               >
                  <Typography className="text-justify"><b className="mx-3">que.({index + 1})</b> {value.questiontitle}</Typography>
               </AccordionSummary>
               <AccordionDetails style={{ backgroundColor: "#f1f5f8" }}>
                  <Typography className="text-justify">
                     <pre className='mx-3' style={{ fontWeight: " bolder", fontSize: "18px" }}>
                        {value.describetopic}
                     </pre>
                  </Typography>
                  <hr />
                  <div>
                     {
                        show && <>
                           <div className="my-3">
                              <h6>Write Your Answer : </h6>
                              <Formik
                                 initialValues={{
                                    answer: answer
                                 }}
                                 onSubmit={(val) => {
                                    AddAnswer(val, value._id)
                                    setShow(!show)
                                 }}
                              >
                                 {formik => (
                                    <Form>
                                       <textarea className='form-control shadow-none' style={{ width: "100%" }} label="Enter Answer: " name="answer" type='text' placeholder="Enter Answer" onChange={(e) => { formik.setFieldValue('answer', e.target.value); setAnswer(e.target.value) }} />
                                       <ErrorMessage component='b' name="describetopic" className="error" />
                                       <div className="modal-footer">
                                          <button className="btn btn-warning" type='submit'  >Submit</button>
                                       </div>
                                    </Form>
                                 )
                                 }
                              </Formik>
                           </div>
                        </>
                     }
                  </div>
                  <div className='text-right'>
                     <Button className='mx-2' onClick={() => setShow(!show)} variant="outlined">{show ? "Hide" : "Give Answer"}</Button>
                  </div>
                  <div>
                     <p>Answer :</p>
                     {
                        allAnswer.map((value) => {
                           return <div key={value._id}><Allanswer value={value}  />
                              <hr />
                           </div>

                        })
                     }
                  </div>


               </AccordionDetails>
            </Accordion>

         </div>
      </Fade>
   );
}


