import React, { useContext } from 'react';
import AllContext from '../../context/AllContext';
import Slide from 'react-reveal/Slide';

export default function Counter() {

  const context = useContext(AllContext);
  const {allNews,event,alljob} = context
  const allNewsLength = allNews.length
  const eventLength = event.length
  const allJobLength = alljob.length
  // console.log(allNewsLength)
  // console.log(eventLength)
  // console.log(allJobLength)


  return <div className='counter d-flex flex-wrap justify-content-around align-items-center py-5' >
    <Slide left>
    <div style={{fontSize:"23px"}}>
      <i className="fas fa-newspaper mx-3"style={{fontSize:"50px"}}></i>
      <span ><b>{allNewsLength}+</b> News</span>
    </div>
    </Slide>
    <Slide top>
    <div style={{fontSize:"23px"}}>
      <i className="fas fa-images mx-3"style={{fontSize:"50px"}}></i>
      <span><b>{allNewsLength+eventLength+allJobLength}+</b> image</span>
    </div>
    </Slide>
    <Slide bottom>
    <div style={{fontSize:"23px"}}>
      <i className="fas fa-calendar-week mx-3"style={{fontSize:"50px"}}></i>
      <span><b>{eventLength}+</b> events</span>
    </div>
    </Slide>
    <Slide right>
    <div style={{fontSize:"23px"}}>
      <i className="fas fa-medal mx-3"style={{fontSize:"50px"}}></i>
      <span><b>{allJobLength}+</b> jobs</span>
    </div>
    </Slide>
  </div>;
}
