import React, { useContext, useEffect, useState } from 'react';
import AllContext from '../../context/AllContext';
import Gallery from './Gallery';
import Fade from 'react-reveal/Fade';

export default function MainGalleryComponent() {

   const [galleryNav, setGalleryNav] = useState("all");
   const context = useContext(AllContext);
   const { allNews, event, alljob,allgallery,allGallery } = context

   useEffect(() => {
      allGallery()
   }, []);


   return <div className='newsbox' style={{ minHeight: "100vh", height: "auto", boxSizing: "border-box" }} >
      <div className='newsbox'>
         <div className='text-center Add_News' >
            <h1>All Gallery Archive</h1>
            <p>Alumni Needs enables you to harness the power of your alumni network. Whatever may be the need
            </p>
         </div>
      </div>
    
      <div className='d-flex flex-wrap mt-3 justify-content-center'>

         <p className={`mx-3 ${galleryNav === "news" ? "bg-light" : "bg-warning"} text-center pt-1 `} style={{ width: "100px", height: "34px", cursor: "pointer" }} onClick={() => setGalleryNav("news")}>News</p>

         <p className={`mx-3 ${galleryNav === "job" ? "bg-light" : "bg-warning"} text-center pt-1 `} style={{ width: "100px", height: "34px", cursor: "pointer" }} onClick={() => setGalleryNav("job")}>Job</p>

         <p className={`mx-3 ${galleryNav === "event" ? "bg-light" : "bg-warning"} text-center pt-1 `} style={{ width: "100px", height: "34px", cursor: "pointer" }} onClick={() => setGalleryNav("event")}>Event</p>

         <p className={`mx-3 ${galleryNav === "all" ? "bg-light" : "bg-warning"} text-center pt-1 `} style={{ width: "100px", height: "34px", cursor: "pointer" }} onClick={() => setGalleryNav("all")}>All</p>
      </div>
      <div className='text-center my-3'>
         <h1 className='text-warning'>---------{galleryNav.toUpperCase()}---------</h1>
      </div>
      <div className='d-flex justify-content-center flex-wrap'>
         {
            galleryNav === "news" && allNews.map((value) => {
               return <Fade left> <Gallery image="http://localhost:8000/public/images/news/" imgname={value.news_image}  key={value._id}/></Fade>
            })
         }
         {
            galleryNav === "job" && alljob.map((value) => {
               return <Fade right> <Gallery image="http://localhost:8000/public/images/jobs/" imgname={value.jobimage}  key={value._id}/></Fade>
            })
         }
         {
            galleryNav === "event" && event.map((value) => {
               return<Fade top> <Gallery image="http://localhost:8000/public/images/events/" imgname={value.image}  key={value._id}/></Fade>
            })
         }
         {
            galleryNav === "all" && event.map((value) => {
               return <Fade bottom><Gallery image="http://localhost:8000/public/images/events/" imgname={value.image}  key={value._id}/></Fade>
            })
         }
         {
            galleryNav === "all" && alljob.map((value) => {
               return <Fade top><Gallery image="http://localhost:8000/public/images/jobs/" imgname={value.jobimage} key={value._id} /></Fade>
            })
         }
         {
            galleryNav === "all" && allNews.map((value) => {
               return <Fade left><Gallery image="http://localhost:8000/public/images/news/" imgname={value.news_image} key={value._id} /></Fade>
            })
         }
         {
            galleryNav === "all" && allgallery.map((value) => {
               return <Fade bottom> <Gallery image="http://localhost:8000/public/images/gallery/" imgname={value.imageName} key={value._id} /></Fade>
            })
         }
      </div>
   </div>;
}
