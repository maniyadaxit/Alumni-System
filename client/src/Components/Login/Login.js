import React, { useContext } from 'react'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import TextField from './TextField'
import { Link } from 'react-router-dom'
import AllContext from '../../context/AllContext'
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { useHistory } from 'react-router-dom'


function Login() {
    const history = useHistory()
    const context = useContext(AllContext)
    const { logIn } = context
    // email send

    // const onSubmit = (e) => {
    //     e.preventDefault()
    //     emailjs.sendForm('service_i9barkx', 'template_8hhfvw9', e.target, 'user_VTxPWGv1cGxmLPXl4qqsU').then(result => { console.log(result) }).catch(error => { console.log(error) })
    // }

    // const submit = async (value) => {
    // const { firstName, lastName, email, password } = value;
    // const response = await fetch("https://react-firbase-71f95-default-rtdb.firebaseio.com/daxitreact.json", {
    //     method: "post",
    //     headers: {
    //         "Content-Type": "application/json"
    //     },
    //     body: JSON.stringify({ firstName, lastName, email, password })
    // });
    // console.log(value);
    // }
    const validate = Yup.object({
        email: Yup.string()
            .email("invalid email")
            .required("required..."),
        password: Yup.string()
            .required("required..."),
    })

    return (
        <>
            <div className='d-flex justify-content-center align-items-center flex-wrap mb-5' style={{ color: "#1d2a57", minHeight: "85vh" }}>
                <div className='box2 mt-4' style={{ overflow: "hidden" }}>
                    <img src={require("./image/login.jpg")} alt="" srcSet="" />
                </div>
                <div className="row box1">
                    <div className="" style={{ width: "75vw" }}>
                        <Formik
                            initialValues={{
                                email: "",
                                password: ""
                            }}
                            validationSchema={validate}
                            onSubmit={(value) => {
                                logIn(value)
                                setTimeout(() => {
                                    localStorage.getItem('auth-token') && history.push('/home')
                                }, 2000);
                            }}

                        >
                            {formik => (
                                <div>
                                    <h1 className="mb-4 font-weight-bold display-4 text-center">Login</h1>
                                    <Form /* onSubmit={onSubmit} */ >
                                        <TextField label="Email" name="email" type="email" />
                                        <TextField label="Password" name="password" type="password" />
                                        <Link to="/forgotpassword" style={{ display: "block", textAlign: "end" }}>Forgot Password</Link>
                                        <button className='btn mt-3 mx-2' type='submit' style={{ backgroundColor: "#ffc107" }}>Login</button>
                                        <button className='btn btn-white mt-3 ml-3 mx-2' type='reset'>Cancel</button>
                                    </Form>
                                </div>
                            )}
                        </Formik>
                    </div>

                </div>
            </div>
            <ToastContainer />
        </>
    )
}

export default Login
