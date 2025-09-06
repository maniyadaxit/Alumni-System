import { Button } from '@mui/material';
import React, { useContext } from 'react';
import "./gallery.css"
import CloseIcon from '@mui/icons-material/Close';
import AllContext from '../../Context/AllContext';

export default function AllGallery(props) {
  const Context = useContext(AllContext)
  const { removeGallery } = Context
  const { value }= props 
  return <>
    <div className='divgallery mx-4 my-3' >
      <img src={`http://localhost:8000/public/images/gallery/${value.imageName}`} alt="" />
        {/* <a className="add" href={`http://localhost:3000/Gallery`} target="_blank"></a> */}
        <div className="pb-4 galleryoverlay d-flex flex-wrap justify-content-evenly align-items-end">
          <Button onClick={()=>removeGallery(value._id)} className="border-white mx-1 p-2 text-white" variant="outlined" endIcon={< CloseIcon />}>
            Delete
          </Button>
      </div>
    </div>
  </>;
}
