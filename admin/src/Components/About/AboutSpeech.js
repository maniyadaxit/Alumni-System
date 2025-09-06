import React, { useContext, useEffect, useState } from 'react'
import AllSpeech from './AllSpeech'
import Managespeech from './Managespeech'
import './about.css'
import AllContext from '../../Context/AllContext'

export default function AboutSpeech() {
   const [showAbout, setShowAbout] = useState(true)
   const Context = useContext(AllContext)
   const { Allspeech, allSpeech } = Context

   useEffect(() => {
      Allspeech()
   }, [])

   return (
      <>
         <div className='d-flex justify-content-evenly flex-wrap mt-2'>
            <button to="/" className='btn btn-primary' onClick={() => { setShowAbout(true) }}>All Speech</button>
            <button to="/" className='btn btn-warning' onClick={() => { setShowAbout(false) }}>Manage Speech </button>
         </div>
         {
            showAbout ? <>
               <h3 className='text-center'>AboutSpeech</h3>
               <div className='d-flex flex-wrap justify-content-around m-4'>

                  {
                     allSpeech.map((value, index) => {
                        return <AllSpeech value={value} index={index} key={value._id} />
                    })
                 }
               </div>
            </> : <Managespeech setShowAbout={setShowAbout}/>
         }
      </>
   )
}






