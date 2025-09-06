import React, { useState, useContext } from 'react';
import { useEffect } from 'react';
import AllContext from '../../Context/AllContext';
import AddCommitte from './AddCommitte';
import ViewAllCommitte from './ViewAllCommitte';

export default function CommitteComponent() {
  const [showCommitte, setShowCommitte] = useState(true);
  const Context = useContext(AllContext)
  const { AllCommitte, allCommitte, progress } = Context

  useEffect(() => {
    AllCommitte()
  }, [])


  return <>
    {
        progress === 100 &&
      <div>
        <div className='d-flex justify-content-evenly flex-wrap mt-2'>
          <button to="/" className='btn btn-primary' onClick={() => { setShowCommitte(true) }}>All Committe</button>
          <button to="/" className='btn btn-warning' onClick={() => { setShowCommitte(false) }}>Manage Committe </button>
        </div>
        {
          showCommitte ? <>
            <h3 className='text-center my-5 text-secondary'>View All Committe</h3>
            <div className='mt-5 d-flex flex-wrap justify-content-evenly'>
              {
                allCommitte.map((value, index) => {
                  return <ViewAllCommitte key={index} value={value} />
                })
              }
            </div>
          </> : <>
            <h3 className='text-center my-5 text-secondary'>Add Committe</h3>
            <div className='mt-5'>
              <AddCommitte setShowCommitte={setShowCommitte} />
            </div>
          </>
        }
      </div>
    }
  </>
}
