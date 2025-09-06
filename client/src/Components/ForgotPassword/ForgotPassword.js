import { Form, Formik } from 'formik';
import React, { useState } from 'react'
import TextField from './TextField';
import * as Yup from 'yup'
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import AllContext from '../../context/AllContext.js';

export default function ForgotPassword() {

  const Context =  useContext(AllContext)
  const {sendEmail} = Context


   const validate = Yup.object({
      email: Yup.string()
        .email("Email are not valid")
        .required("Email is required.."),
    });
    

  return (
   <div className='d-flex justify-content-center' style={{ overflow: "hidden"  }}>
      <div className="row mb-5 box1">
        <div
          className=""
          style={{ width: "30vw", margin: "50px auto", minWidth: "319px",padding:"0px"}}
        >
            {/* <img src={require("./signup-illustration.png")} alt="" style={{width:"100%",height:""}}/> */}
            
          <Formik
            initialValues={{
              email: "",
            
            }}
            validationSchema={validate}
            onSubmit={(value) => {
               sendEmail(value)
            }}
          >
            {(formik) => (
              <div>
                <h2 className="my-4 font-weight-bold text-secondary" >Forgot Password</h2>
                <Form>
                  <TextField label="Email" name="email" type="email" placeholder="Enter Email" />

                  <button
                    className="btn  mt-3 mx-2 bg-warning"
                    type="submit"
                    style={{ borderColor:" #49a5bb" }}
                    
                  >
                    Send Email
                  </button>
                  <Link to="/" className="btn btn-light mt-3 ml-3 mx-2" type="reset" style={{borderColor:"black"}}>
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

