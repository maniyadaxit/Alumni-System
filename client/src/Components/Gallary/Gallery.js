import React from 'react';
import './gallery.css'

export default function Gallery(props) {
   const { image, imgname } = props

   return <>

         <div className='divgallery mx-4 my-3' >
            <img src={`${image}${imgname}`} alt="" />
            <a className='galleryoverlay text-center d-block' href={`${image}${imgname}`} target="_blank">
               <div className="add d-inline-block"></div>
            </a>
         </div>
   
   </>
}
