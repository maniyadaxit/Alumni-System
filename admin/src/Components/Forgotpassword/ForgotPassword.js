import { Form, Formik } from 'formik';
import React, { useState } from 'react'
import TextField from './TextField';
import * as Yup from 'yup'
import { useContext } from 'react';
import AllContext from '../../Context/AllContext';
import { Link } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar'
import { ToastContainer } from 'react-toastify'


export default function ForgotPassword() {

  const Context = useContext(AllContext)
  const {sendEmail,progress} = Context

   const validate = Yup.object({
      email: Yup.string()
        .email("Email are not valid")
        .required("Email is required.."),
    });
    

  return (
    <>
   <div style={{ overflow: "hidden" }}>
      <div className="row mb-5 box1">
        <div
          className=""
          style={{ width: "30vw", margin: "50px auto", minWidth: "319px",padding:"0px"}}
        >
            <img src={require("./signup-illustration.png")} alt="" style={{width:"100%",height:""}}/>
            <p className='text-center'>Welcome to admin page <span className='text-center d-inline-block h4' style={{color:"#49a5bb"}}>Forgot Password...</span></p>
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
                  <TextField label="Email" name="email" type="email" />

                  <button
                    className="btn  mt-3 mx-2"
                    type="submit"
                    style={{ backgroundColor: "rgb(79 202 173 / 31%)",borderColor:" #49a5bb" }}
                    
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
    <LoadingBar
    className='color'
    // color='red'
    progress={progress}
    // onLoaderFinished={() => setProgress(0)}
  />
  </>
  )
}

