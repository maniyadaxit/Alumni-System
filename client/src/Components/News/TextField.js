import { ErrorMessage, useField } from 'formik'
import React,{useState} from 'react'
import './textfield.css'

const TextField = ({ label,placeholder, ...props }) => {

    const [field, meta] = useField(props)
    const [show, setshow] = useState(true)

    return (
        <>
        {/* // <div className='my-3'> */}
                {!show && <label className='title' htmlFor={field.name}>{label}</label>}
                <input className={` form-control shadow-none`} autoComplete='off' {...field} {...props}  onFocus={()=>setshow(false)}  placeholder={show ? placeholder : ""}/>
                <ErrorMessage  component='div' name={field.name} className="newserror" />
        {/* // </div> */}
            </>
    )
}


export default TextField