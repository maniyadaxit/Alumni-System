import React, { useContext, useEffect } from 'react'
import './about.css'
import Fade from 'react-reveal/Fade';
import AllContext from '../../context/AllContext';
export default function AboutSpeech() {

   const Context = useContext(AllContext)
   const { Allspeech, allSpeech } = Context

   useEffect(() => {
     Allspeech()
   }, [])
   

   return (
      <>
         <h3 className='text-center'>AboutSpeech</h3>
         <div className='d-flex flex-wrap justify-content-around m-4'>

            {
               allSpeech.map((value,index) => {
                  return <Fade top>
                     <div className="mt-5 speech" style={{ width: "450px", textAlign: "justify" }} >
                        <img className="aboutImg" src={`http://localhost:8000/public/images/speech/${value.image}`} alt="" style={{ width: "40px", height: "40px" }} />
                        <i class="fas fa-quote-right"></i><br />
                        {value.speech}
                        <div className='mx-3 mt-2'>
                           <p style={{ margin: "0px", padding: "0px" }}><b>{value.name}</b></p>
                           <span>{value.profession}</span>
                        </div>
                     </div>
                  </Fade>


               })
            }


         </div>
      </>
   )
}
