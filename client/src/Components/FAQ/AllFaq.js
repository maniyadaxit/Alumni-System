import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Fade from 'react-reveal/Fade';

export default function AllQuestions(props) {

  // const Context = React.useContext(AllContext)
  // const { AddAnswer, AllAnswer, allAnswer } = Context
  // const [answer, setAnswer] = React.useState("")
  // const [show, setShow] = React.useState(false)
  // const [showans, setShowAns] = React.useState(false)
  const { value, index, handleChange, expanded } = props


  // React.useEffect(() => {
  //   AllAnswer(value._id)
  // }, [])


  return (
    <Fade top>
    <div className='my-5 discussionComponent' style={{ margin: "auto" }}>
      <Accordion expanded={expanded === `panel${index}`} onChange={handleChange(`panel${index}`)} style={{ width: "100%" }}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`panel${index}bh-content`}
          id={`panel${index}bh-header`}
          style={{ backgroundColor: "rgb(178 193 243 / 64%)", borderLeft: "10px solid #485a98" }}

        >
          <Typography><b className="mx-3" style={{width:"90%",margin:"0px 0px 0px 3%",fontWeight:" bolder",fontSize:"18px"}}>que.({index + 1})  {value.FAQ}</b> </Typography>
        </AccordionSummary>
        <AccordionDetails style={{ backgroundColor: "#f1f5f8" }}>
          <div>
            <pre className='mx-3' style={{width:"90%",margin:"0px 0px 0px 3%",fontWeight:" bolder",fontSize:"18px"}}>
              {value.FAQanswer}
            </pre>
          </div>
        </AccordionDetails>
      </Accordion>
    </div>
    </Fade>

  );
}


