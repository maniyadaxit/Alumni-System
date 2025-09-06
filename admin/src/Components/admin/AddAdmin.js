import { ErrorMessage, Field, Form, Formik } from "formik";
import React, { useContext, useState } from "react";
import TextField from "./Textfield";
import * as Yup from "yup";
import "./textfield.css";
import AllContext from "../../Context/AllContext";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

export default function AddAdmin(props) {
  const [image, setimage] = useState("");
  const [show, setShow] = useState(false);
  const Context = useContext(AllContext)
  const {AddAdmin} = Context
  const {setShowAdminProps} =   props

  

  const validate = Yup.object({
    name: Yup.string().required("Name are required..."),
    email: Yup.string()
      .matches(
        /^[a-z0-9](\.?[a-z0-9]){5,}@g(oogle)?mail\.com$/,
        "Please Write valid Email"
      )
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
    image: Yup.string().required("Image are required..."),
  });

  return (
    <div style={{ overflow: "hidden" }}>
      <div className="row mb-5 box1">
        <div
          className=""
          style={{ width: "40vw", margin: "auto", minWidth: "319px" }}
        >
          <Formik
            initialValues={{
              name: "",
              email: "",
              password: "",
              confirmpassword: "",
              image: image,
            }}
            validationSchema={validate}
            onSubmit={(value) => {
              AddAdmin(value);
              setShowAdminProps(true)
            }}
          >
            {(formik) => (
              <div>
                <h2 className="my-4 font-weight-bold text-secondary" >Create Admin</h2>
                <Form>
                  <TextField id="name" label="Full Name" name="name" type="text" />
                  <TextField id="email"  label="Email" name="email" type="email" />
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
                  <div className="">
                    <TextField
                    id="password"
                      label="Password"
                      name="password"
                      type={!show ? "password" : "text"}
                    />
                  </div>

                  <div className="cp">
                    <TextField
                    id="cppwd"
                      label="Confirm Password"
                      name="confirmpassword"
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
                  <button
                    className="btn  mt-3 mx-2"
                    type="submit"
                    style={{ backgroundColor: "#ffc107" }}
                  >
                    Add Admin
                  </button>
                  <button className="btn btn-primary mt-3 ml-3 mx-2" type="reset">
                    Cancel
                  </button>
                </Form>
              </div>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}
