import React, { useContext, useEffect } from 'react'
import { useHistory } from 'react-router-dom'
import AllContext from '../../context/AllContext'
import './detailnews.css'
import Fade from 'react-reveal/Fade';
import {format} from 'timeago.js'
function DetailNews(props) {
   const history = useHistory()
   const context = useContext(AllContext)
   const { detailNews, userNews} = context

   useEffect(() => {
      detailNews(props.match.params.id)
      // eslint-disable-next-line
   }, [])
   return (
      <>
         {/* <div className='d-flex justify-content-center outerdiv align-items-center' > */}
         <Fade right>
         <div className="modal-dialog font " role="document" >
            <div className="modal-content">
               <div className="modal-header ">
                  <h5 className="modal-title heading">{userNews.newsType}</h5>
               </div>
               <div className="modal-body detaildiv" >
                  <div>{userNews.news_image !== undefined ? <img className='detailimage' src={`http://localhost:8000/public/images/news/${userNews.news_image}`} alt="not available" /> : ""}</div>
                  <div className='text-left' style={{ overflowWrap: "anywhere" }}>
                     <h1 className='text-justify' style={{ display: "inline-block", margin: "15px 0px", textIndent: "50px", letterSpacing: "2px", color: "#251f1f" }}>{userNews.title}</h1>

                     <pre className='text-justify' style={{ fontSize: "18px", letterSpacing: "1px", color: "#5e5a5a" }}>
                        {userNews.description}
                     </pre>

                     <div><span style={{ fontSize: "16px", letterSpacing: "1px", color: "#5e5a5a" }}>{format(userNews.createdAt)}</span></div>
                     <div>
                        <span style={{ fontSize: "16px", letterSpacing: "1px", color: "#5e5a5a" }}>Author Name <b style={{ display: "inline-block" }}>{userNews.name}</b> </span>
                        <br />
                        <span style={{ fontSize: "16px", letterSpacing: "1px", color: "#5e5a5a" }}>Email : <b style={{ display: "inline-block" }}>{userNews.email}</b> </span>

                     </div>
                     <div>
                        <span style={{ fontSize: "16px", letterSpacing: "1px", color: "#5e5a5a" }}>User Image : </span>{userNews.userImage !== undefined ? <img src={`http://localhost:8000/public/images/user/${userNews.userImage}`} alt="not found" style={{ width: "70px", height: "64px", borderRadius: "100%" }} /> : ""}
                     </div>
                  </div>

               </div>
               <div className="modal-footer">

                  <button type="button" className="btn btn-secondary bg-warning text-dark" onClick={() => history.push("/news")} data-dismiss="modal">Back</button>
               </div>
            </div>
         </div>
         </Fade>
         {/* </div> */}
      </>
   )
}

export default DetailNews
