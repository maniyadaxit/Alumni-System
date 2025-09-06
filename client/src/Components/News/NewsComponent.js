import React, { useContext, useRef } from 'react'
import { Link } from 'react-router-dom'
import './news.css'
import Slide from 'react-reveal/Slide';
import AllContext from '../../context/AllContext';
import {format} from 'timeago.js'

function NewsComponent(props) {
   const Context = useContext(AllContext)
   const {progress} = Context
   const { value,color } = props
   const ref = useRef(null)
   const onHandleChange = () => {
      ref.current.click()
   }


   return (
      <>
        {
           progress === 100 &&  <Slide left>
           <div className="card mx-5 my-4" style={{ width: "20rem", borderRadius: "16px",backgroundColor:"#f1f5f8" }}>
              <span className="badge bg-warning newschannel" style={{ color: "#1d2a57", fontSize: '14px' }}>{value.newsType}</span>
              <div className='text-center'>
                 <img src={`http://localhost:8000/public/images/news/${value.news_image}`} className="card-img-top newsimage" alt="..." style={{ width: "90%", height: "11rem" }} />
              </div>
              <div className="card-body" >
                 <h5 className="card-title">{value.title.slice(0, 40)}...</h5>
                 <p className="card-text text-justify" style={{ color: "#808080eb" }}>{value.description.slice(0, 90)}...</p>
                 <span style={{ color: "#808080eb", fontSize: "12px" }}>upload Date: <b className='text-dark'>{format(value.createdAt)}</b> </span>
                 <br />
                 <span style={{ color: "#808080eb" }}>Author by <b style={{ color: "black" }}>{value.name}</b> </span>
                 <br />
                 <button className="btn btn-primary" onClick={onHandleChange} style={{ backgroundColor: "#1d2a57", borderRadius: " 16px" }}>Read More<i className="fas fa-paper-plane mx-2"></i></button>
              </div>
              {/* <!-- Button trigger modal --> */}
              <Link type="button" to={`/news/${value._id}`} className="btn btn-primary" style={{ visibility: "hidden" }} ref={ref} data-toggle="modal" data-target="#exampleModalCenter">
              </Link>
           </div>
        </Slide>
      //   {/* <!-- Modal --> */}
        
        }

      </>
   )
}

export default NewsComponent
