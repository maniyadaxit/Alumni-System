import { Form, Formik } from 'formik';
import React, { useState } from 'react'
import TextField from './TextField';
import * as Yup from 'yup'
import { useContext } from 'react';
import AllContext from '../../Context/AllContext';
import { Link } from 'react-router-dom';

export default function Login() {
  const Context = useContext(AllContext)
  const {loginAdmin} = Context

   const validate = Yup.object({
      email: Yup.string()
        .email("Email are not valid")
        .required("Email is required.."),
      password: Yup.string()
        .required("PassWord is required..."),
    });
    

  return (
   <div style={{ overflow: "hidden" }}>
      <div className="row mb-5 box1">
        <div
          className=""
          style={{ width: "30vw", margin: "50px auto", minWidth: "319px",padding:"0px"}}
        >
            <img src={require("./signup-illustration.png")} alt="" style={{width:"100%",height:""}}/>
            <p className='text-center'>Welcome to admin page <span className='text-center d-inline-block h4' style={{color:"#49a5bb"}}>Login First...</span></p>
          <Formik
            initialValues={{
              email: "",
              password:""
            }}
            validationSchema={validate}
            onSubmit={(value) => {
              loginAdmin(value)
            }}
          >
            {(formik) => (
              <div>
                <h2 className="my-4 font-weight-bold text-secondary" >Login...</h2>
                <Form>
                  <TextField label="Email" name="email" type="email" />
                 
                  
                  <div className="">
                    <TextField
                      label="Password"
                      name="password"
                      type="password"
                    />
                  </div>
                 
                  <Link to="/forgotpassword" className='text-end text-black ' style={{cursor:"pointer",textDecoration:"underline",display:"block" }}>forgot <span style={{color:"#49a5bb"}}>password</span></Link>

                  <button
                    className="btn  mt-3 mx-2"
                    type="submit"
                    style={{ backgroundColor: "rgb(79 202 173 / 31%)",borderColor:" #49a5bb" }}
                  >
                    Login..
                  </button>
                  <button className="btn btn-light mt-3 ml-3 mx-2" type="reset" style={{borderColor:"black"}}>
                    Cancel
                  </button>
                </Form>
              </div>
            )}
          </Formik>
        </div>
      </div>
    </div>
  )
}
