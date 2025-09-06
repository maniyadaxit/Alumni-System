import React, { useContext, useState } from 'react'
import AllContext from '../../context/AllContext'
import './Poll.css'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Button } from '@mui/material';
import Fade from 'react-reveal/Fade';

export default function Poll(props) {


   const { value, index, handleChange, expanded } = props
   const Context = useContext(AllContext)
   const { Ans1, Ans2, Ans3, Ans4, ratio, findOnePoll,allans } = Context
   const [show, setshow] = useState(true)
   const onhandleChange = (val, id) => {
      localStorage.setItem(value._id, value._id)
      setshow(false)
      if (val === 1) {
         Ans1(id)
      }
      if (val === 2) {
         Ans2(id)
      }
      if (val === 3) {
         Ans3(id)
      }
      if (val === 4) {
         Ans4(id)
      }
   }

   return (
      <Fade right>
      <div className='my-3 mx-3'  >
         <Accordion expanded={expanded === `panel${index}`} onChange={handleChange(`panel${index}`)} style={{ width: "100%" }} onClick={() => findOnePoll(value._id)}>
            <AccordionSummary
               expandIcon={<ExpandMoreIcon />}
               aria-controls={`panel${index}bh-content`}
               id={`panel${index}bh-header`}
               style={{ backgroundColor: "#ffc107b5" }}

            >
               <Typography><b>Poll {index + 1 } : {value.polltitle}</b>  </Typography>
            </AccordionSummary>
            <AccordionDetails style={{backgroundColor:"#f1f5f8"}}>
               <Typography>
                  <div className="card mx-3 my-3 p-3 mainChoicediv" style={{ backgroundColor: "#f1f5f8", boxShadow: "2px 2px 14px 1px lightgrey", borderRadius: "14px", height: "1%" }}>
                     {/* <div className="card-body m">
                        <h5 className="card-title">Poll {index + 1}</h5>
                        <p className="card-text text-justify">{value.polltitle}</p>
                     </div> */}
                     <ul className="ChoiceBox">
                        {
                           value.option.map((val, index) => {
                              return localStorage.getItem(value._id) !== value._id ? show ? <li className='Choice my-2' key={index} style={{ cursor: "pointer" }} onClick={() => onhandleChange(index + 1, value._id)} ><p className='d-inline-block mx-2' style={{ width: "40%" }} >{val}</p></li> : <>
                                 <li className='Choice my-2' key={index} style={{ cursor: "pointer" }} ><p className='d-inline-block mx-2' style={{ width: "40%" }} >{val}</p><span className="text-right d-inline-block" style={{ width: "50%" }} >{(ratio[index] * 100 / allans).toFixed()}%</span></li></> : <>
                                 <li className='Choice my-2' key={index} style={{ cursor: "pointer" }}  ><p className='d-inline-block mx-2' style={{ width: "40%" }} >{val}</p><span className="text-right d-inline-block" style={{width:"50%"}} >{(ratio[index] * 100 / allans).toFixed()}%</span></li>
                              </>
                           })
                        }
                     </ul>
                  </div>
               </Typography>
            </AccordionDetails>
         </Accordion>
      </div>
      </Fade>
   )
}
