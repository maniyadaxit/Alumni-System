import React, { useContext, useState } from 'react';
import { ErrorMessage, /* Field */ Form, Formik } from 'formik'
import * as Yup from 'yup'
import AllContext from '../../Context/AllContext';

export default function ManageGallery() {

  const Context = useContext(AllContext)
  const {Add_Gallery} = Context 
  const [image, setimage] = useState("")
  const validate = Yup.object({
    image: Yup.string().required("Image are required...")
 })


  return <div>
    <div style={{ overflow: "hidden" }}>
      <div className="row mb-5 box1">
        <div
          className=""
          style={{ width: "40vw", margin: "auto", minWidth: "319px" }}
        >
          <Formik
            initialValues={{
              image: image,
            }}
            validationSchema={validate}
            onSubmit={(value) => {
              Add_Gallery(value);
            }}
          >
            {(formik) => (
              <div>
                <Form>
                  <div className='mb-3'>
                    <label className='text-secondary' htmlFor="image">Upload Image : </label>
                    <input className={` form-control shadow-none`} type="file" name="image" id="image" onChange={(e) => { formik.setFieldValue('image', e.target.files[0]); setimage(e.target.files[0]) }} />
                    <ErrorMessage component='b' name="image" className="error" />
                  </div>

                  <br />
                  <button
                    className="btn  mt-3 mx-2"
                    type="submit"
                    style={{ backgroundColor: "#ffc107" }}
                  >
                    AddImage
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
  </div>;
}
