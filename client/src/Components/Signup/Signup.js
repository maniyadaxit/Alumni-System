import React, { useState, useContext } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import TextField from "./TextField";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import { Link } from 'react-router-dom'
import "./textfield.css";
import AllContext from "../../context/AllContext";
import { useHistory } from "react-router-dom";

function SignUp() {
  const context = useContext(AllContext);
  const [fileName, setFilename] = useState("");
  const { addUser } = context;
  const [show, setShow] = useState(false);
  const history = useHistory()
  const validate = Yup.object({
    fname: Yup.string()
      .min(1, "Plz Enter Valid Name")
      .required("Fname is required..."),
    lname: Yup.string()
      .min(1, "Plz Enter Valid Surname")
      .required("Lname is required..."),
    gender: Yup.string().required("Gender is required..."),
    email: Yup.string()
      .matches(
        /^[a-z0-9](\.?[a-z0-9]){5,}@g(oogle)?mail\.com$/,
        "Please Write valid Email"
      )
      .email("Email are not valid")
      .required("Email is required.."),
    erno: Yup.string()
      .matches(/^([eE]).[0-9]{6,}$/, "Enrollment no are not valid")
      .min(7, "Erno are not valid...")
      .required("Erno is required.."),
    passyear: Yup.date().required("Passing Year is required..."),
    depertment: Yup.string().required("Depertment is required..."),
    city: Yup.string().required("city is required..."),
    platform: Yup.string().required("platform is required..."),
    workexp: Yup.date().required("workexp. are required..."),
    companyname: Yup.string().required("companyname are required..."),
    pno: Yup.string()
      .matches(/^[6-9]\d{9}$/, "please write valid phone number")
      .min(10, "phoneno is too short")
      .required("Phone No is required..."),
    image: Yup.string().required("Image is required..."),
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
    <>
      <div
        className="d-flex justify-content-center align-items-center flex-wrap"
        style={{ color: "#1d2a57" }}
      >
        <div className="box2 mt-4" style={{ overflow: "hidden" }}>
          <img src={require("./Image/signup.png")} alt="" srcSet="" />
        </div>
        <div className="row mb-5 box1">
          <div className="" style={{ width: "75vw", margin: "auto" }}>
            <Formik
              initialValues={{
                fname: "",
                lname: "",
                gender: "",
                email: "",
                erno: "",
                passyear: "",
                depertment: "",
                platform: "",
                companyname: "",
                workexp: "",
                city: "",
                pno: "",
                image: "",
                password: "",
                confirmpassword: "",
              }}
              validationSchema={validate}
              onSubmit={(value) => {
                // console.log(value)
                addUser(value);
                history.push("/")
                // setTimeout(() => {
                //     history.push("/home")
                // }, 5000);
                // diffToast()
              }}
            >
              {(formik) => (
                <div>
                  <h1 className="my-4 font-weight-bold display-4 text-center">
                    SignUp
                  </h1>
                  <Form>
                    <TextField label="Fname" name="fname" type="text" placeholder="Enter First Name" />
                    <TextField label="Lname" name="lname" type="text" placeholder="Enter Second Name" />
                    <h6>Select Gender :</h6>
                    <div
                      className="form-control shadow-none"
                      style={{ backgroundColor: "#f0f0ff" }}
                    >
                      <label
                        htmlFor="male"
                        style={{ margin: "0px 10px 0 20%" }}
                      >
                        Male
                      </label>
                      <Field
                        type="radio"
                        name="gender"
                        id="male"
                        value="male"
                      />
                      <label
                        htmlFor="female"
                        style={{ margin: "0px 10px 0 10px" }}
                      >
                        Female
                      </label>
                      <Field
                        type="radio"
                        name="gender"
                        id="female"
                        value="female"
                      />
                    </div>
                    <ErrorMessage
                      component="div"
                      name="gender"
                      className="error"
                    />
                    <TextField
                      label="Email"
                      name="email"
                      type="email"
                      id="email"
                      placeholder="Enter Email"
                    />
                    <TextField label="Erno" name="erno" type="text" placeholder="Enter Erno" />
                    <TextField
                      label="Passing Year"
                      name="passyear"
                      type="month"
                      min="2000"
                    />
                    <TextField
                      label="Department"
                      name="depertment"
                      type="text"
                      placeholder="Enter Department"
                    />
                    <TextField
                      label="Platform"
                      name="platform"
                      type="text"
                      placeholder="Enter Platform"
                    />
                    <TextField
                      label="Work Experience"
                      name="workexp"
                      type="date"
                    />
                    <TextField
                      label="Company Name"
                      name="companyname"
                      type="text"
                      placeholder="Enter Compay Name"
                    />
                    <TextField
                      label="City"
                      name="city"
                      type="text"
                      placeholder="Enter City"

                    />
                    <TextField label="Phone No" name="pno" type="tel" placeholder="Enter Pno" />

                    {/* file upload */}

                    {/* <TextField
                                            label="Upload You Image"
                                       x     name="image"
                                            type="file"
                                            onChange={imageUpload}
                                        /> */}

                    {/* demo file upload */}
                    <div className="my-3">
                      <label htmlFor="Uploadimg">Upload You Image</label>
                      <input
                        className={`form-control shadow-none`}
                        type="file"
                        autoComplete="off"
                        id="Uploadimg"
                        name="image"
                        onChange={(e) => {
                          formik.setFieldValue("image", e.target.files[0]);
                          setFilename(e.target.value);
                        }}
                      />
                      {fileName === "" && (
                        <ErrorMessage
                          component="div"
                          name="image"
                          className="error"
                        />
                      )}
                    </div>

                    <div className="mb-4">
                      <TextField
                        label="Password"
                        name="password"
                        type={!show ? "password" : "text"}
                        placeholder="Enter Password"
                      />
                    </div>
                    <TextField
                      label="Confirm Password"
                      name="confirmpassword"
                      type={!show ? "password" : "text"}
                      placeholder="Enter ConfirmPassword"
                    />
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
                    <button
                      className="btn  mt-3 mx-2"
                      type="submit"
                      style={{ backgroundColor: "#ffc107" }}
                    >
                      SignUp
                    </button>
                    <button
                      className="btn btn-white mt-3 ml-3 mx-2"
                      type="reset"
                    >
                      Cancel
                    </button>
                  </Form>
                </div>
              )}
            </Formik>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
}

export default SignUp;
