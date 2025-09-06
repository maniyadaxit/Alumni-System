import { Formik, Form, ErrorMessage } from 'formik';
import React, { useContext, useState } from 'react'
import * as Yup from 'yup'
import AllContext from '../../Context/AllContext';
import TextField from './Textfield';

export default function AddDiscussion(props) {
  const {setShowDiscussion} = props
  const [topic, setTopic] = useState()
  const Context = useContext(AllContext)
  const {AddDiscussion} = Context

  const validate = Yup.object({
    type: Yup.string().required("type are required..."),
    topictitle: Yup.string().required("topic title are required..."),
    describetopic: Yup.string().required("topic description are required...")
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
                type: "",
                topictitle: "",
                describetopic: ""

              }
            }
            validationSchema={validate}
            onSubmit={(value) => {
              AddDiscussion(value)
              setShowDiscussion(true)
              // AddAdmin(value);
              // setShowAdminProps(true)
            }}
          >
            {(formik) => (
              <div>
                <h2 className="my-4 font-weight-bold text-secondary" >Add Discussion</h2>
                <Form>
                  <TextField label="Enter Question Type(e.g.:- html,css,js etc...): " name="type" type='text' placeholder="Enter Question Type (e.g.:- html,css,js etc...)" />
                  <TextField label="Topic Title :" name="topictitle" type='text' placeholder="Enter topic title" />
                  <label htmlFor="describetopic">Describe Topic:</label>
                  <textarea className='form-control shadow-none' style={{ width: "100%" }} label="Enter Question Type(e.g.:- html,css,js etc...): " name="describetopic" type='text' placeholder="Describe Topic" onChange={(e) => { formik.setFieldValue('describetopic', e.target.value); setTopic(e.target.value) }} />
                  <ErrorMessage component='b' name="describetopic" className="error" />


                  <br />

                  <button
                    className="btn  mt-3 mx-2"
                    type="submit"
                    style={{ backgroundColor: "#ffc107" }}
                  >
                    AddAdmin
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
