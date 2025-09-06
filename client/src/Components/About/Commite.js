import React, { useContext, useEffect } from 'react';
import AllContext from '../../context/AllContext';
import './about.css'
import Fade from 'react-reveal/Fade';
export default function Commite() {

   const Context = useContext(AllContext)
   const { AllCommitte, allCommitte } = Context

   useEffect(() => {
      AllCommitte()
   }, [])


   return <div className='' style={{ margin: "75px 0" }}>
      <h2 className='text-center'>Our Honorable Committe</h2>
      <div className='d-flex flex-wrap justify-content-around' style={{ width: "100%", /* margin: "0px auto" */ }}>
         {
            allCommitte.map((value,index) => {
               return <Fade left> <div className='my-5 commiteimg mx-5' style={{ width: "262px", height: "262px" }} key={value._id}>
                  <img src={`http://localhost:8000/public/images/committe/${value.image}`} alt="" style={{ width: "100%", height: "100%" }} />
                  <div className='commitename text-center'>
                     <h5>{value.teachername}</h5>
                     <p>{value.post}</p>
                  </div>
               </div></Fade>
            })
         }


      </div>
   </div>
}
