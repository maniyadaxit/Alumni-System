import { Button } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import CheckIcon from '@mui/icons-material/Check';
import { useContext, useEffect } from 'react';
import AllContext from '../../Context/AllContext';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';

export default function ShowNews(props) {

  const Context = useContext(AllContext)
  const { FindNewsById, detailNews,deleteNewsById } = Context

  // console.log(detailJob)

  useEffect(() => {
    FindNewsById(props.match.params.id)
  }, [])

  return (
    <>
      <div className='mainDiv mb-5 d-flex justify-content-center'>
        <div className="boxdiv">
          <div className='text-center'>
            <img className='mb-3'src={`http://localhost:8000/public/images/news/${detailNews.news_image}`} alt="error" />
          </div>
          <hr />
          <div className=''>
            <p><span className='detail'>{`${detailNews.title}`}</span></p>
            <p><span className='detail'>{detailNews.description}</span></p>
            <p><b className='detailField' >ChannelName : </b><span className='detail'>{detailNews.channelname}</span></p>
            <p><b className='detailField' >News Url: </b><span className='detail'>{detailNews.newsurl}</span></p>
            <p><b className='detailField' >News Type : </b><span className='detail'>{detailNews.newsType}</span></p>
            <p><b className='detailField' >Country : </b><span className='detail'>{detailNews.country}</span></p>
            <p><b className='detailField' >State : </b><span className='detail'>{detailNews.state}</span></p>
            <p><b className='detailField' >City : </b><span className='detail'>{detailNews.city}</span></p>
            <p><b className='detailField' >Last Date : </b><span className='detail'>{detailNews.date}</span></p>
            <p><b className='detailField' >UserName : </b><span className='detail'>{detailNews.name}</span></p>
            <p><b className='detailField' >UserEmail : </b><span className='detail'>{detailNews.email}</span></p>

            <div className='pb-3'>
              <Link to="/News" style={{ textDecoration: "none" }}>
                <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" startIcon={< ArrowBackIcon />}>
                  Back
                </Button>
              </Link>
              <Link to={`/News/detailUser/${detailNews.user}`} style={{textDecoration:"none"}}>
                <Button className="bg-white mx-1 p-2 mt-2" variant="outlined" startIcon={< AccessibilityNewIcon />}>
                  User Detail
                </Button>
              </Link>
              <Link to="/News" style={{textDecoration:"none"}}>
              <Button onClick={()=>deleteNewsById(detailNews._id)} className="bg-white mx-1 p-2 mt-2" variant="outlined" endIcon={< CloseIcon />}>
                Delete
              </Button>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}
