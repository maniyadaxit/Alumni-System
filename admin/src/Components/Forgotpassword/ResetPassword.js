import { Form, Formik } from 'formik';
import React, { useContext, useState } from 'react'
import TextField from './TextField';
import * as Yup from 'yup'
import { Link } from 'react-router-dom';
import AllContext from '../../Context/AllContext';
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';

export default function ResetPassword() {
   const history = useHistory()
   const Context = useContext(AllContext)
   const {resetpassword} = Context

   const validate = Yup.object({
      email: Yup.string()
      .email("Email are not valid")
      .required("Email is required.."),
      password: Yup.string()
         .matches(
            /^(?=.*[A-Z].*[A-Z])(?=.*[!@#$&*])(?=.*[0-9].*[0-9])(?=.*[a-z].*[a-z].*[a-z]).{8,}$/,
            "at least 8 characters length , 2 letters in Upper Case,1 Special Character like (!@#$&*),2 numerals,3 letters in Lower Case"
         )
         .required("PassWord is required..."),
      confirmpassword: Yup.string()
         .oneOf([Yup.ref("password"), null], "Passwords must match")
         .required("Confirm Password is required..."),
   });



   return (
      <div style={{ overflow: "hidden" }}>
         <div className="row mb-5 box1">
            <div
               className=""
               style={{ width: "30vw", margin: "50px auto", minWidth: "319px", padding: "0px" }}
            >
               <img src={require("./signup-illustration.png")} alt="" style={{ width: "100%", height: "" }} />
               <p className='text-center'>Welcome to Reset page <span className='text-center d-inline-block h4' style={{ color: "#49a5bb" }}>Reset Pasword...</span></p>
               <Formik
                  initialValues={{
                     email:"",
                     password: "",
                     confirmpassword: "",

                  }}
                  validationSchema={validate}
                  onSubmit={(value) => {
                     console.log('value',value)
                     resetpassword(value)
                     history.push("/")
                  }}
               >
                  {(formik) => (
                     <div>
                        <h2 className="my-4 font-weight-bold text-secondary" >Reset Password</h2>
                        <Form>
                           <TextField label="Email" name="email" type="email" />
                           <div className="">
                              <TextField
                                 label="Password"
                                 name="password"
                                 type="password"
                              />
                           </div>
                           <div className="">
                              <TextField
                                 label="confirmpassword"
                                 name="confirmpassword"
                                 type="password"
                              />
                           </div>
                           <button
                              className="btn  mt-3 mx-2"
                              type="submit"
                              style={{ backgroundColor: "rgb(79 202 173 / 31%)", borderColor: " #49a5bb" }}
                           >
                              Reset Password
                           </button>
                           <Link to="/" className="btn btn-light mt-3 ml-3 mx-2" type="reset" style={{ borderColor: "black" }}>
                              Cancel
                           </Link>
                        </Form>
                     </div>
                  )}
               </Formik>
            </div>
         </div>
      </div>
   )
}
