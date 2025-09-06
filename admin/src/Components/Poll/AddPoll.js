import { Form, Formik } from 'formik';
import React, { useState } from 'react'
import TextField from './TextField';
import * as Yup from 'yup'
import { useContext } from 'react';
import AllContext from '../../Context/AllContext';

export default function AddPoll(props) {

   const {setShowPoll} = props

   const [showOption1, setShowOption1] = useState(false)
   const [showOption2, setShowOption2] = useState(false)
   const Context = useContext(AllContext)
   const {AddPoll,AllPoll} = Context

   const onHandelChange = () => {
      setShowOption1(false)
      setShowOption2(false)
   }

   
   

   const validate = Yup.object({
      polltitle: Yup.string().required("Title are required..."),
      option1: Yup.string().required("Option 1 are required..."),
      option2: Yup.string().required("Option 2 are required..."), 
   })

   return (<div>
      <div style={{ overflow: "hidden" }}>
         <div className="row mb-5 box1">
            <div
               className=""
               style={{ width: "40vw", margin: "auto", minWidth: "319px" }}
            >
               <Formik
                  initialValues={{
                     polltitle: "",
                     option1: "",
                     option2: "",
                     option3: "",
                     option4: "",
                  }}
                  validationSchema={validate}
                  onSubmit={(value) => {
                     AddPoll(value)
                     setShowPoll(true)
                  }}

               >
                  {formik => (
                     <div>
                        <Form>
                           <TextField label="Enter Poll Title : " name="polltitle" type="text" placeholder="Enter Poll Title" />
                           <TextField label="Enter Option1 : " name="option1" type="text" placeholder="Enter Option1" />
                           <TextField label="Enter Option2 : " name="option2" type="text" placeholder="Enter Option2" />

                           {showOption1 && <TextField label="Enter Option3 : " name="option3" type="text" placeholder="Enter Option3" /> }
                           {showOption2 &&<TextField label="Enter Option4 : " name="option4" type="text" placeholder="Enter Option4" />
                           }

                           {
                              !showOption1 && <button className="btn btn-warning" onClick={() => setShowOption1(true)} >Option + </button>
                           }
                           {
                              showOption1 && <button className="btn btn-warning" onClick={() => setShowOption2(true)} disabled={showOption2=== true && true} >Option + </button>
                           }
                           


                           <br />
                           <button
                              className="btn  mt-3 mx-2"
                              type="submit"
                              style={{ backgroundColor: "#ffc107" }}
                           >
                              Add Poll
                           </button>
                           <button className="btn btn-primary mt-3 ml-3 mx-2" type="reset" onClick={onHandelChange}>
                              Cancel
                           </button>
                        </Form>
                     </div>
                  )}
               </Formik>
            </div>
         </div>
      </div>
   </div>
   )
}
