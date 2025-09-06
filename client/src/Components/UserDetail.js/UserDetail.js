import React, { useContext, useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import AllContext from '../../context/AllContext';
import './userdetail.css'
import Fade from 'react-reveal/Fade';
import { Button } from '@mui/material';
import { ErrorMessage, Form, Formik } from 'formik';
import TextField from './TextField';
import * as Yup from "yup";


export default function UserDetail(props) {
   const context = useContext(AllContext);
   const { userDetail, userdetail, deleteAccount, updateUser ,hideDetail } = context
   const [updateShow, setUpdateShow] = useState(false)
   const [detailShow, setDetailShow] = useState(false)
   const [fileName, setFilename] = useState("");
   const [show, setShow] = useState(false);
   const [hideEmail, setHideEmail] = useState(true)
   const [hidePhone, setHidePhone] = useState(true)

   const validate = Yup.object({
      // city: Yup.string().required("city is required..."),
      // platform: Yup.string().required("platform is required..."),
      // companyname: Yup.string().required("companyname are required..."),
      pno: Yup.string()
         .matches(/^[6-9]\d{9}$/, "please write valid phone number")
         .min(10, "phoneno is too short"),
      // image: Yup.string().required("Image is required..."),
      password: Yup.string()
         .matches(
            /^(?=.*[A-Z].*[A-Z])(?=.*[!@#$&*])(?=.*[0-9].*[0-9])(?=.*[a-z].*[a-z].*[a-z]).{8,}$/,
            "at least 8 characters length , 2 letters in Upper Case,1 Special Character like (!@#$&*),2 numerals,3 letters in Lower Case"
         ),
      confirmpassword: Yup.string()
         .oneOf([Yup.ref("password"), null], "Passwords must match")
   });



   const history = useHistory()
   useEffect(() => {
      // console.log(props.match.params.id)
      userDetail()
   }, []);

   return <div className='userdetail my-4'>
      <h4 className='text-center mt-2 ' style={{ color: "#1d2a57" }}>User Detail</h4>
      <hr />
      <div className='d-flex flex-wrap justify-content-around'>
         <Fade left>
            <div className='ud1   my-3'>
               <img className='ud1img' src={`http://localhost:8000/public/images/user/${userdetail.image}`} alt="not found" />
            </div>
         </Fade>
         <Fade right>
            <div className='ud2 '>
               {!updateShow && <>
                  <span>User Name : </span><b className='text-muted'>{`${userdetail.fname} ${userdetail.lname}`}</b> <br />
                  <span>Gender : </span><b className='text-muted'>{userdetail.gender}</b> <br />
                  <span>User Email : </span><b className='text-muted'>{userdetail.email}</b> <br />
                  <span>User Erno : </span><b className='text-muted'>{userdetail.erno}</b> <br />
                  {/* <span>User Name : </span><b className='text-muted'>{userdetail.passyear}</b> <br /> */}
                  <span>User Depertment : </span><b className='text-muted'>{userdetail.depertment}</b> <br />
                  <span>User PhoneNo  : </span><b className='text-muted'>{userdetail.pno}</b> <br />
                  <span>Catagory : </span><b className='text-muted'>{userdetail.catagory}</b> <br /></>
               }
               {
                  updateShow && <Formik
                     initialValues={{
                        platform: "",
                        companyname: "",
                        city: "",
                        pno: "",
                        image: "",
                        oldpassword: "",
                        password: "",
                        confirmpassword: "",
                     }}
                     validationSchema={validate}
                     onSubmit={(value) => updateUser(value, userdetail._id)}
                  >


                     {formik => (
                        <Form>
                           <div className="modal-body">
                              <TextField label="Phone No" name="pno" type="tel" />


                              <TextField
                                 label="Platform"
                                 name="platform"
                                 type="text"
                              />
                              <TextField
                                 label="Company Name"
                                 name="companyname"
                                 type="text"
                              />
                              <TextField
                                 label="City"
                                 name="city"
                                 type="text"
                              />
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
                                 <div className="mb-4">
                                    <TextField
                                       label="Oldpassword"
                                       name="oldpassword"

                                    />
                                 </div>
                                 <div className="mb-4">
                                    <TextField
                                       label="New Password"
                                       name="password"
                                       type={!show ? "password" : "text"}
                                    />
                                 </div>
                                 <TextField
                                    label="Re-enter Password"
                                    name="confirmpassword"
                                    type={!show ? "password" : "text"}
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
                              </div>
                           </div>
                           <div className="modal-footer">
                              <button className="mx-2 btn btn-primary" type="submit"   >Update Data</button>
                           </div>
                        </Form>
                     )}
                  </Formik>
               }
               {
                  detailShow && <Formik
                     initialValues={{
                        hideemail: "no",
                        hidephone: "no",
                     }}
                     // validationSchema={validate}
                     onSubmit={(value) => hideDetail(value,userdetail._id)}
                  >

                     {formik => (
                        <Form>
                           <div className="modal-body">

                              <div className="form-check">
                                 <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="email"
                                    name="hideemail"
                                    onChange={(e) => {setHideEmail(!hideEmail); formik.setFieldValue("hideemail",  hideEmail ? "yes" : "no"); }}
                                    checked={!hideEmail}
                                 />
                                 <label
                                    className="form-check-label"
                                    htmlFor="email"
                                    style={{ cursor: "pointer" }}
                                 >
                                    Hide Email
                                 </label>
                              </div>
                              <div className="form-check">
                                 <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="phone"
                                    name="hidephone"
                                    onChange={(e) => {setHidePhone(!hidePhone); formik.setFieldValue("hidephone", hidePhone ? "yes" : "no" ); }}
                                    checked={!hidePhone}
                                 />
                                 <label
                                    className="form-check-label"
                                    htmlFor="phone"
                                    style={{ cursor: "pointer" }}
                                 >
                                    Hide Phone
                                 </label>
                              </div>

                           </div>
                           <div className="modal-footer">
                              <button className="mx-2 btn btn-primary" type="submit"  >Update Data</button>
                           </div>
                        </Form>
                     )}
                  </Formik>
               }
               <br />
               <a href="/"><button className='btn btn-warning my-3' onClick={() => { deleteAccount(userdetail._id); history.push("/home") }}>Delete Account</button></a>
               <Button className="mx-2" variant='outlined' onClick={() => setUpdateShow(!updateShow)} >update {updateShow ? <i className="fas fa-eye-slash"></i> : <i className="fas fa-eye"></i>}</Button>
               <Button className="mx-2" variant='outlined' color="warning" onClick={() => setDetailShow(!detailShow)} >Detail {detailShow ? <i className="fas fa-eye-slash"></i> : <i className="fas fa-eye"></i>}</Button>
            </div>
         </Fade>
      </div >
   </div >;
}
