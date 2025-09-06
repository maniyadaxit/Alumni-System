import { ErrorMessage, useField } from 'formik'
import React from 'react'
// import './textfield.css'

 const TextField = ({label,...props}) => {
 
    const [field,meta] = useField(props)


    return (
      <div className='my-3'>
      <label className='text-secondary' htmlFor={field.name}>{label}</label>
      <input className={`form-control shadow-none ${meta.touched && meta.error && 'is-invalid'}`} autoComplete='off' {...field} {...props} style={{backgroundColor:"rgb(79 202 173 / 31%)",borderColor:" #49a5bb"}} />
      <ErrorMessage  component='b' name={field.name} className="error" />
  </div>
    )
}


export default TextField