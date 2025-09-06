import { Formik, Form, ErrorMessage } from 'formik';
import React, { useContext, useState } from 'react'
import * as Yup from 'yup'
import AllContext from '../../Context/AllContext';
import TextField from './Textfield';

export default function Managespeech(props) {
  // const { setShowDiscussion } = props
  // const [topic, setTopic] = useState()
  const Context = useContext(AllContext)
  const { AddSpeech } = Context
  const [image, setimage] = useState()
  const [speech, setSpeech] = useState()

  const validate = Yup.object({
    name: Yup.string().required("name are required..."),
    image: Yup.string().required("image are required..."),
    profession: Yup.string().required("profession are required..."),
    speech: Yup.string().required("speech are required...")
  })


  return (
    <div style={{ overflow: "hidden" }}>
      <div className="row mb-5 box1">
        <div
          className=""
          style={{ width: "40vw", margin: "auto", minWidth: "319px" }}
        >
          <Formik
            initialValues={
              {
                name: "",
                image: image,
                profession: "",
                speech: speech

              }
            }
            validationSchema={validate}
            onSubmit={(value) => {
              AddSpeech(value)
              props.setShowAbout(true)
              // setShowDiscussion(true)
              // AddAdmin(value);
              // setShowAdminProps(true)
            }}
          >
            {(formik) => (
              <div>
                <h2 className="my-4 font-weight-bold text-secondary" >Add Discussion</h2>
                <Form>
                  <TextField label="Enter Person Name " name="name" type='text' placeholder="Enter Person Name " />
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
                  <TextField label="Enter Profession :" name="profession" type='text' placeholder="Enter Profession" />
                  <label htmlFor="speech">Describe Topic:</label>
                  <textarea className='form-control shadow-none' style={{ width: "100%" }} label="Enter Speech " name="speech" type='text' placeholder="Enter Speech " onChange={(e) => { formik.setFieldValue('speech', e.target.value); setSpeech(e.target.value) }} />
                  <ErrorMessage component='b' name="speech" className="error" />
                  <br />

                  <button
                    className="btn  mt-3 mx-2"
                    type="submit"
                    style={{ backgroundColor: "#ffc107" }}
                    
                  >
                    AddSpeech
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
  )
}
