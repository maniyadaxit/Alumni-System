import React, { useContext } from 'react'
import AllContext from '../../context/AllContext'
import ViewEvent from '../Events/ViewEvent'
import NewsComponent from '../News/NewsComponent'
import Job from '../Jobs/Job'
import AllQuestions from '../Discussion/AllQuestions'
export default function Notification() {
  const Context = useContext(AllContext)
  const { allNews, userdetail,deleteNews,deleteEvent,event,alljob,deleteJob,allDiscussionDetail,deleteDiscussion } = Context

  const [expanded, setExpanded] = React.useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };




  return (
    <>
      <h4 className='mt-3 text-center'>---------------Your News---------------</h4>
      <div className='d-flex flex-wrap justify-content-center' >
        {allNews.map(value => {
          return value.user === userdetail._id && <div key={value._id} > <NewsComponent value={value} user={value.user} color={true} />
          <div className='text-center mb-5'> <button className="btn btn-danger" onClick={()=>deleteNews(value._id)} ><i className="fas fa-trash-alt"></i></button></div>
          </div>
        })
        }
      </div>
      <h4 className='mt-3 text-center'>---------------Your Events---------------</h4>
      <div className='d-flex flex-wrap justify-content-center' >
        {event.map(value => {
          return value.user === userdetail._id && <div key={value._id}> <ViewEvent value={value}   />
          <div className='text-center mb-5'> <button className="btn btn-danger" onClick={()=>deleteEvent(value._id)} ><i className="fas fa-trash-alt"></i></button></div>
          </div>
        })
        }
      </div>
      <h4 className='mt-3 text-center'>---------------Your Jobs---------------</h4>
      <div className='d-flex flex-wrap justify-content-center' >
        {alljob.map((value,index) => {
          return value.user === userdetail._id && <div key={index}> <Job  value={value} />
          <div className='text-center mb-5'> <button className="btn btn-danger" onClick={()=>deleteJob(value._id)} ><i className="fas fa-trash-alt"></i></button></div>
          </div>
        })
        }
      </div>
      <h4 className='mt-3 text-center'>---------------Your Discussion---------------</h4>
      <div className=''  >
        {allDiscussionDetail.map((value,index) => {
          return value.user === userdetail._id && <div key={index}> <AllQuestions value={value} key={value._id} index={index} expanded={expanded} handleChange={handleChange}/>
          <div className='text-center mb-5'> <button className="btn btn-danger" onClick={()=>deleteDiscussion(value._id)} ><i className="fas fa-trash-alt"></i></button></div>
          </div>
        })
        }
      </div>
    </>
  )
}
