import { ErrorMessage, Field, Form, Formik } from "formik";
import React, { useContext, useState } from "react";
import TextField from "./TextField";
import * as Yup from "yup";
import AllContext from "../../Context/AllContext";
// import "./textfield.css";

export default function AddCommitte(props) {
   const { setShowCommitte } = props
   const [image, setimage] = useState("");
   const [post, setPost] = useState("");
   const [showPost, setShowPost] = useState(false);
   const Context = useContext(AllContext)
   const { Addcommitte } = Context

   const validate = Yup.object({
      name: Yup.string().required("Name are required..."),
      post: Yup.string().required("Post is required.."),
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
                     post: "",
                     image: image,
                  }}
                  validationSchema={validate}
                  onSubmit={(value) => {
                     Addcommitte(value);
                     setShowCommitte(true);
                  }}
               >
                  {(formik) => (
                     <div>
                        <Form>
                           <TextField label="Full Name :" name="name" type="text" />

                           <div className="mb-3">
                              <label className="text-secondary" htmlFor="post">Select Post :</label>
                              <select
                                 className="form-control shadow-none"
                                 style={{ backgroundColor: "#f0f0ff" }}
                                 name="post"
                                 id="post"
                                 value={post}
                                 onChange={(e) => {
                                    formik.setFieldValue("post", e.target.value);
                                    setPost(e.target.value);
                                 }}
                                 onClick={() => setShowPost(true)}
                              >
                                 {showPost ? (
                                    <>
                                       <option>I/C Principle</option>
                                       <option>HOD</option>
                                       <option>ASST.Proffessor</option>
                                    </>
                                 ) : (
                                    <option>--Please Select--</option>
                                 )}
                              </select>
                              <ErrorMessage
                                 component="b"
                                 name="country"
                                 className="error"
                              />
                           </div>

                           <div className="mb-3">
                              <label className="text-secondary" htmlFor="image">
                                 Upload Image :{" "}
                              </label>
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

                           <br />
                           <button
                              className="btn  mt-3 mx-2"
                              type="submit"
                              style={{ backgroundColor: "#ffc107" }}
                           >
                              Add Committe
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
   );
}
