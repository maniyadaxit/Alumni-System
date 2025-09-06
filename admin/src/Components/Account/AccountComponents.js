import { ErrorMessage, Form, Formik } from 'formik';
import React, { useContext, useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import AllContext from '../../Context/AllContext';
import * as Yup from 'yup'

import './userdetail.css'
import TextField from './Textfield';
import { getByDisplayValue } from '@testing-library/react';

export default function AccountComponents() {

   const context = useContext(AllContext);
   const { yourdetail, yourDetail,updateAdmin } = context
   const [show, setShow] = useState(false)
   const [update, setupdate] = useState(false)
   const [image, setimage] = useState("")

   const validate = Yup.object({
      
      newpassword: Yup.string()
         .matches(
            /^(?=.*[A-Z].*[A-Z])(?=.*[!@#$&*])(?=.*[0-9].*[0-9])(?=.*[a-z].*[a-z].*[a-z]).{8,}$/,
            "at least 8 characters length , 2 letters in Upper Case,1 Special Character like (!@#$&*),2 numerals,3 letters in Lower Case"
         ),
      cppassword: Yup.string()
         .oneOf([Yup.ref("newpassword"),null], "Passwords must match")
   })


   // const history = useHistory()

   useEffect(() => {
      // console.log(props.match.params.id)
      // userDetail()
      yourdetail()
   }, []);

   return <>
      <div className='container userdetail my-4' style={{ width: "100%" }} >
         <h4 className='text-center mt-2 ' style={{ color: "#1d2a57" }}>User Detail</h4>
         <hr />
         <div className='d-flex flex-wrap justify-content-evenly'>
            <div className='ud1   my-3' width="30%">
               <img className='ud1img' src={`http://localhost:8000/public/images/user/${yourDetail.image}`} alt="not found" />
               {/* <i class="fas fa-upload text-primary upload" ></i> */}
            </div>
            <div className='ud2 '>
               {
                  !update ? <><span>User Name : </span><b className='text-muted'>{`${yourDetail.fullname}`}</b> <br />
                     <span>email : </span><b className='text-muted'>{yourDetail.email}</b> <br /></> : <>
                     <div>

                        <div style={{ overflow: "hidden" }}>
                           <div className="row mb-5 box1">
                              <div
                                 className=""
                                 style={{ width: "40vw", margin: "auto", minWidth: "319px" }}
                              >
                                 <Formik
                                    initialValues={
                                       {
                                          image:image,
                                          oldpassword: "",
                                          newpassword: "",
                                          cppassword: ""

                                       }
                                    }
                                    validationSchema={validate}
                                    onSubmit={(value) => {
                                       updateAdmin(value,yourDetail._id)
                                       
                                    }}
                                 >
                                    {(formik) => (
                                       <div>
                                          <Form>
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
                                             <TextField label="Enter old password: " name="oldpassword" type='password' placeholder="Enter old password" />
                                             <div className="">
                                                <TextField
                                                   id="password"
                                                   label="Enter new password"
                                                   name="newpassword"
                                                   placeholder="Enter new password"
                                                   type={!show ? "password" : "text"}
                                                />
                                             </div>

                                             <div className="cp">
                                                <TextField
                                                   id="cppassword"
                                                   label="re-enter password"
                                                   name="cppassword"
                                                   placeholder="re-enter password"
                                                   type={!show ? "password" : "text"}
                                                />
                                             </div>

                                             <br />
                                             <div className="form-check">
                                                <input
                                                   className="form-check-input"
                                                   type="checkbox"
                                                   id="cheacked"
                                                   onChange={() => setShow(!show)}
                                                   checked={show}
                                                />
                                                <label
                                                   className="form-check-label"
                                                   htmlFor="cheacked"
                                                   style={{ cursor: "pointer" }}
                                                >
                                                   Show PassWord
                                                </label>
                                             </div>


                                             <br />

                                             <button
                                                className="btn  mt-3 mx-2"
                                                type="submit"
                                                style={{ backgroundColor: "#ffc107" }}
                                             >
                                                Update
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
                  </>

               }
              <div className='text-center'>
              <button className='btn btn-warning my-3 mx-2' onClick={() => { setupdate(!update) }} >Update {!update ? "Show" : "Hide"}</button>
              </div>

            </div>
         </div>
      </div>
   </>
}
