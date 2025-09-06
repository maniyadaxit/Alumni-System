import axios from 'axios';
import { ErrorMessage, Form, Formik } from 'formik';
import React, { useRef, useState, useEffect, useContext } from 'react';
import TextField from './TextField';
import * as Yup from 'yup'
import AllContext from '../../Context/AllContext';

export default function AddJob(props) {

  const {setShowJob} = props
  const Context = useContext(AllContext)
  const {AddJob}  = Context 

  const [image, setimage] = useState();
    const [country, setcountry] = useState("")
    const [countryfeatch, setcountryfeatch] = useState(null);
    useEffect(()=>{
      async function fetchData(){
         const result = await axios.get("https://restcountries.com/v3.1/all")
         const data = await result.data
         let output = ""
         data.map(
            (value) => (
               output += `<option>${value.name.common}</option>`
            ))
         setcountryfeatch(output)

      }
      fetchData()
      // eslint-disable-next-line  
   }, []);

   const countryfatch = () => {
    document.getElementById("country").innerHTML = countryfeatch
  }

  // validation
  const validation = Yup.object({
    jobtitle: Yup.string().required("Job title are require..."),
    jobdesignation: Yup.string().required("Job designation are require..."),
    companyname: Yup.string().required("company name are require..."),
    country: Yup.string().required("country are require..."),
    state: Yup.string().required("state are require..."),
    city: Yup.string().required("city are require..."),
    jobdescription: Yup.string().required("job description are require..."),
    jobimage: Yup.string().required("image are require..."),
    lastdate: Yup.date().required("lastdate are require..."),
    joburl: Yup.string().matches(/[-a-zA-Z0-9@:%._~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_.~#?&//=]*)/, 'pleasr write valid url').required("please enter url...")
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
              jobtitle: "",
              companyname: "",
              jobdesignation: "",
              country: "",
              state: "",
              city: "",
              jobdescription: "",
              jobimage: image,
              joburl: "",
              lastdate: ""
            }}
            validationSchema={validation}
            onSubmit={(value) => {
              AddJob(value);
              setShowJob(true);
            }}
          >
            {(formik) => (
              <div>
                <Form>
                  <TextField label="Job Title :" name="jobtitle" type="text" placeholder="Enter Job Title"  />
                  <TextField label="Enter CompanyName :" name="companyname" type="text"  placeholder="Enter Company Name" />
                  <TextField label="Job Designation :" name="jobdesignation" type="text"  placeholder="Enter Job Designation" />

                  <div className='mb-3' >
                    <label className='text-secondary' htmlFor="country">Select Country</label>
                    <select className='form-control shadow-none' style={{ backgroundColor: "#f0f0ff" }} name="country" id="country" value={country} onChange={(e) => {
                      formik.setFieldValue('country', e.target.value); setcountry(e.target.value)
                    }} onClick={countryfatch} >
                      <option >--please select Country--</option>
                    </select>
                    <ErrorMessage component='b' name="country" className="error" />
                  </div>

                  {/* state */}
                  <TextField label="State: " name="state" id="state" type="text" placeholder="Enter State" />
                  {/* city */}
                  <TextField label="City: " name="city" id="city" type="text" placeholder="Enter City" />
                  {/* job description */}
                  <TextField label="Job Descriptions: " name="jobdescription" id="jobdescription" type="text" placeholder="Enter Job Description" />
                  {/* joburl */}
                  <TextField label="Job Url: " name="joburl" id="joburl" type="text" placeholder="Enter Job Url" />
                  {/* last date */}
                  <TextField label="Last Date: " name="lastdate" id="lastdate" type="date" placeholder="Enter last Date" />
                  {/* image */}
                  <div className="mb-3">
                    <label className="text-secondary" htmlFor="jobimage">Upload Image : </label>
                    <input
                      className={` form-control shadow-none`}
                      type="file"
                      name="jobimage"
                      id="jobimage"
                      onChange={(e) => {
                        formik.setFieldValue("jobimage", e.target.files[0]);
                        setimage(e.target.files[0]);
                      }}
                    />
                    <ErrorMessage
                      component="b"
                      name="jobimage"
                      className="error"
                    />
                  </div>

                  <br />
                  <button
                    className="btn  mt-3 mx-2"
                    type="submit"
                    style={{ backgroundColor: "#ffc107" }}
                  >
                    AddJob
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
