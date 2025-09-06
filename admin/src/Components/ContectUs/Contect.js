import React, { useContext, useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import CheckIcon from '@mui/icons-material/Check';
import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import AllContext from '../../Context/AllContext';
import MailIcon from '@mui/icons-material/Mail';
import { ErrorMessage, Form, Formik } from 'formik';
import TextField from './TextField';
import * as Yup from "yup";

export default function Contect(props) {

   const { value, index } = props
   const Context = useContext(AllContext)
   const { deleteContect,sendmail } = Context
   const [reply, setReply] = useState("")
   const [show, setShow] = useState(false)
   const validate = Yup.object({
      reply: Yup.string().required("Answer are required..."),
   })
   return <>
      <div className="card text-dark  mb-3 mx-2 dashboard p-3" style={{ borderRadius: "20px", width: '354px', backgroundColor: "#d8e0e982" }}>
         {/* <img src={require("./mountains-g6224abdde_1920.jpg")} alt="" /> */}
         {/* <hr /> */}
         <p>({index + 1})</p>
         <div className="pt-2 pb-3">
            <p><b className='detailField'>Name : </b><span className='detail'>{`${value.name}`} </span></p>
            <p><b className='detailField'>Email : </b><span className='detail'>{`${value.email}`} </span></p>
            <p><b className='detailField'>Pno : </b><span className='detail'>{`${value.mobileno}`}</span></p>
            <p><b className='detailField'>Subject : </b><span className='detail'>{`${value.subject}`}</span></p>
            <p><b className='detailField'>Message : </b><span className='detail'>{`${value.message}`}</span></p>
            {/* <p><b className='detailField'>Status : </b><span className='detail'>{`Pending...🕡`}</span></p> */}
            {
               show && <div>
               <Formik
                  initialValues={
                     {
                        name:value.name,
                        email:value.email,
                        reply: reply,

                     }
                  }
                  validationSchema={validate}
                  onSubmit={(value) => {
                     // console.log(value)
                     sendmail(value)
                     setShow(false)
                  }}
               >
                  {(formik) => (
                     <div>
                        <Form>
                           <label htmlFor="reply">Enter Reply:</label>
                           <textarea className='form-control shadow-none' style={{ width: "100%" }} label="Enter Reply: " name="reply" type='text' placeholder="Enter Reply" onChange={(e) => { formik.setFieldValue('reply', e.target.value); setReply(e.target.value) }} />
                           <ErrorMessage component='b' name="reply" className="error" />


                           <br />

                           <button
                              className="btn mx-2"
                              type="submit"
                              style={{ backgroundColor: "#ffc107" }}
                           >
                              Send <i className="fas fa-paper-plane"></i>
                           </button>
                           <button className="btn btn-primary  ml-3 mx-2" type="reset" onClick={()=>setShow(false)}>
                              Clear
                           </button>
                        </Form>
                     </div>
                  )}
               </Formik>
            </div>
            }
            <div className="d-flex flex-wrap justify-content-evenly">

               <Button onClick={() => setShow(!show)}  className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={< MailIcon />}>
                  Mail
               </Button>

               <Button onClick={() => deleteContect(value._id)} className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={< CloseIcon />}>
                  Delete
               </Button>

            </div>
         </div>
      </div>
   </>;
}
