import { ErrorMessage, useField } from 'formik'
import React, { useState } from 'react'
// import './textfield.css'

const TextField = ({ label, placeholder, ...props }) => {

    const [field, /* meta */] = useField(props)
    const [show, setshow] = useState(true)

    return (
        <>
            <div className='my-3'>
                {!show && <label htmlFor={field.name}>{label}</label>}
                <input className={` form-control shadow-none`} id="contect" autoComplete='on' {...field} {...props} onFocus={() => setshow(false)} placeholder={show ? placeholder : ""} />
                <ErrorMessage component='b' name={field.name} className="error" />
            </div>
        </>
    )
}


export default TextField