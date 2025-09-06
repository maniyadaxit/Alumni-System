import React, { useContext, useState, useEffect } from 'react'
// import { Formik, Form } from 'formik'
// import * as YUP from 'yup'
import './news.css'
// import UserContext from '../../context/AllContext'
import AddNews from './AddNews'
import AllNews from './AllNews'

import AllContext from '../../context/AllContext'

export default function News() {
   const [form, setForm] = useState(false)
   const context = useContext(AllContext)
   const { ShowNews } = context
   const [ setchangeNews] = useState({})
   useEffect(() => {
      ShowNews()
      // eslint-disable-next-line
   }, [])

   // handle change
   const onhandleChange = () => {
      setForm(!form)
   }
   return (
      <>

         <div className='newsbox'>
            <div className='text-center Add_News' >
               <h1>All News Archive</h1>
               <p>Alumni Needs enables you to harness the power of your alumni network. Whatever may be the need
               </p>
               {localStorage.getItem('auth-token') && <i title="Add News" className={`fas fa-plus-circle ${form && "text-warning"}`} role="button" onClick={onhandleChange} style={{ fontSize: "2em", cursor: "pointer" }}></i>}
               {form && <AddNews onhandleChange={onhandleChange} setchangeNews={ setchangeNews} />}
            </div>
            <div style={{ minHeight: "100vh" }}>
               <AllNews />
            </div>
         </div>
       
      </>
   )
}
