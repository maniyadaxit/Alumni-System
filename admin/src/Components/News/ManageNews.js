import { Button } from '@mui/material';
import React, { useContext } from 'react';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import CloseIcon from '@mui/icons-material/Close';
import { valueToPercent } from '@mui/base';
import { Link } from 'react-router-dom';
import AllContext from '../../Context/AllContext';

export default function ManageNews(props) {
   const { value } = props
   const Context = useContext(AllContext)
   const {deleteNewsById} = Context

   return <div>
      <div className="card text-dark  mb-3 mx-2 dashboard p-3" style={{ borderRadius: "20px", backgroundColor: "#d8e0e982" }}>
         <img src={`http://localhost:8000/public/images/news/${value.news_image}`} alt="" style={{height:"31vh"}} />
         <hr />
         <div className="pt-2 pb-3">
            <p><b>Heading : </b><span>{value.title}</span></p>
            <p><b>Type : </b><span>{value.newsType}</span></p>
            <div className="d-flex flex-wrap justify-content-evenly">
               <Link to={`/News/detailNews/${value._id}`} style={{textDecoration:"none"}}>
                  <Button className="bg-white mx-1 p-2" variant="outlined" startIcon={<RemoveRedEyeIcon />}>
                     Show
                  </Button>
               </Link>
               <Button onClick={()=>{deleteNewsById(value._id)}} className="bg-white mx-1 p-2" variant="outlined" endIcon={< CloseIcon />}>
                  Delete
               </Button>
            </div>
         </div>
      </div>
   </div>;
}
