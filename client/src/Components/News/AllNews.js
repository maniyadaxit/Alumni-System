import NewsComponent from "./NewsComponent"
// import AllNews from './AllNews'
import React, { useContext } from 'react'
import AllContext from "../../context/AllContext"
import Slide from 'react-reveal/Slide';

function AllNews() {
   const context = useContext(AllContext)
   const date = new Date().toISOString().split('T')
   const { allNews } = context
   return (
      <>
         <Slide top>
            <div className='text-center'>
               <h3 className='d-inline-block text-warning' >---------ToDay News---------</h3>
            </div>
         </Slide>
         <div className=' mt-4 d-flex justify-content-center flex-wrap' >
            {
               allNews.length !== 0 ? (allNews.map((value) => {
                  const eventdate = new Date(value.date).toISOString().split('T')
                  if (date[0] === eventdate[0])
                     return <NewsComponent value={value} key={value._id} user={value.user} />
               })) : <h1>To Day new are not availble</h1>
            }
         </div>
         <Slide top>
         <div className='text-center'>
            <h3 className='d-inline-block text-warning' >---------Yesterday News---------</h3>
         </div>
         </Slide>
         <div className=' mt-4 d-flex justify-content-center flex-wrap' >
            {
               allNews.length !== 0 ? (allNews.map((value) => {
                  const eventdate = new Date(value.date).toISOString().split('T')
                  if (date[0] > eventdate[0])
                     return <NewsComponent value={value} key={value._id} user={value.user} />
               })) : <h1>To Day new are not availble</h1>
            }
         </div>
      </>
   )
}

export default AllNews
