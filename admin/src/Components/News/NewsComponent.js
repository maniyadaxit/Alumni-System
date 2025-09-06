import React, { useContext, useEffect } from 'react';
import { useState } from 'react';
import AllContext from '../../Context/AllContext';
import AddNews from './AddNews';
import ManageNews from './ManageNews';

// import AddJob from './AddJob';
// import ManageJob from './ManageJob';

export default function NewsComponent() {
  const Context = useContext(AllContext)
  const { AllNews, allNews ,progress } = Context
  const [showNews, setShowNews] = useState(true);
  useEffect(() => {
    AllNews()
  }, [])

  return <>
    {
      progress === 100 && <div>
        <div className='d-flex justify-content-evenly flex-wrap mt-2'>
          <button className='btn btn-primary' onClick={() => { setShowNews(true) }}>Manage News</button>
          <button className='btn btn-warning' onClick={() => { setShowNews(false) }}>Add News</button>
        </div>
        {
          showNews ? <>
            <h3 className='text-center my-5 text-secondary'>Manage News</h3>
            <div className='mt-5 d-flex flex-wrap justify-content-evenly'>
              {
                allNews.map((value) => {
                  return <ManageNews value={value} key={value._id} />
                })
              }
            </div>
          </> : <>
            <h3 className='text-center my-5 text-secondary'>Add News</h3>
            <div className='mt-5'>
              <AddNews setShowNews={setShowNews} />
            </div>
          </>
        }

      </div>
    }
  </>;
}
