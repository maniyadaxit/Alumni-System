import React, { useContext, useEffect } from 'react';
import { useState } from 'react';
import AllContext from '../../Context/AllContext';
import AllGallery from './AllGallery';
import ManageGallery from './ManageGallery';

export default function GalleryComponents() {

  const Context = useContext(AllContext)
  const { galleryData,progress,All_Gallery } = Context
  const [showGallery, setShowGallery] = useState(true);

  useEffect(() => {
    All_Gallery()
    // console.log()
  }, [])
  
  return <>
    {
      progress === 100 && <div>
      <div className='d-flex justify-content-evenly flex-wrap mt-2'>
        <button className='btn btn-primary mt-1' onClick={() => { setShowGallery(true) }}>All Gallery</button>
        <button className='btn btn-warning mt-1' onClick={() => { setShowGallery(false) }}>Add Gallery</button>
      </div>
      {
        showGallery ? <>
          <h3 className='text-center my-5 text-secondary'>All Gallery</h3>
          <div className='mt-5 d-flex flex-wrap justify-content-evenly'>
            {
              galleryData.map((value)=>{
                return <AllGallery value={value} key={value._id}/>
              })
            }
            
          </div>
        </> : <>
          <h3 className='text-center my-5 text-secondary'>Manage Gallery</h3>
          <div className='mt-5 d-flex flex-wrap justify-content-evenly'>
            <ManageGallery />
          </div>
        </>
      }
    </div>
    }
  </>
}
