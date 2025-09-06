import React, { useContext } from 'react'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import './poll.css'
import AllContext from '../../Context/AllContext';

export default function ManagePoll(props) {

  const Context = useContext(AllContext)
  const {findOnePoll,ratio,allans,deletePoll} = Context
  const { value, index, handleChange, expanded,setExpanded } = props
  

  return (

    <div className='my-3 mx-3'>
      <Accordion expanded={expanded === `panel${index}`} onChange={handleChange(`panel${index}`)} style={{ width: "100%" }}  onClick={() => findOnePoll(value._id)} >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`panel${index}bh-content`}
          id={`panel${index}bh-header`}
          style={{ backgroundColor: "#ffc107b5" }}

        >
          <Typography><b>Poll {index + 1} : {value.polltitle}</b> </Typography>
        </AccordionSummary>
        <AccordionDetails style={{ backgroundColor: "#f1f5f8" }}>
          <Typography>
            <div className="card mx-3 my-3 p-3 mainChoicediv" style={{ backgroundColor: "#f1f5f8", boxShadow: "2px 2px 14px 1px lightgrey", borderRadius: "14px", height: "1%" }}>
                {/* <div className="card-body m">
                  <h5 className="card-title">Poll {index + 1}</h5>
                  <p className="card-text">{value.polltitle}</p>
                </div> */}
              <ul className="ChoiceBox">
                {
                  value.option.map((val, index) => {
                    return   <li className='Choice my-2' key={index} style={{ cursor: "pointer" }}  ><p className='d-inline-block mx-2' style={{ width: "40%" }} >{val}</p><span className="text-end d-inline-block" style={{width:"50%"}} >{ratio[index] === 0 ? "0" : (ratio[index] * 100 / allans).toFixed() }%</span></li>

                  })
                }
              </ul>
            </div>
              <div className="text-end">
              <button className="btn btn-warning" onClick={()=>{setExpanded(false);deletePoll(value._id)}}>Delete</button>
              </div>
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  )
}
