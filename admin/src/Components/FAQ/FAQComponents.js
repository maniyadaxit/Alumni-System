import React, { useContext } from 'react'
import AllContext from '../../Context/AllContext';
import ManageFAQ from './ManageFAQ';

export default function FAQComponents() {

   const Context = useContext(AllContext)
   const { allFaq } = Context
   const [expanded, setExpanded] = React.useState(false);
   const [showUser, setShowUser] = React.useState(true);
   const handleChange = (panel) => (event, isExpanded) => {
      // console.log(isExpanded)
      setExpanded(isExpanded ? panel : false);
   };


   return (
      <>
         <div className='d-flex justify-content-evenly flex-wrap mt-2'>
            <button to="/" className='btn btn-primary' onClick={() => { setShowUser(true) }}>All FAQ</button>
            <button to="/" className='btn btn-warning' onClick={() => { setShowUser(false) }}>Manage FAQ </button>

         </div>
         {
            showUser && <div className=" mt-5 d-flex justify-content-center flex-wrap" style={{ width: "100%" }}> {
               allFaq.map((value, index) => {
                  return value.FAQanswer !=="" && <ManageFAQ value={value} key={value._id} index={index} expanded={expanded} handleChange={handleChange} setExpanded={setExpanded} />
               })
            }
            </div>
         }  
         {
            !showUser && <div className=" mt-5 d-flex justify-content-center flex-wrap" style={{ width: "100%" }}> {
               allFaq.map((value, index) => {
                  return value.FAQanswer ==="" && <ManageFAQ value={value} key={value._id} index={index} expanded={expanded} handleChange={handleChange} setExpanded={setExpanded} />
               })
            }
            </div>
         }
      </>
   )
}
