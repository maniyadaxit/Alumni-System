import React, { useContext, useState } from 'react';
import { useEffect } from 'react';
import AllContext from '../../Context/AllContext';
import AddAdmin from './AddAdmin';
import ViewAllAdmin from './ViewAllAdmin';
// import { Link } from 'react-router-dom';

export default function Admin() {
  const Context = useContext(AllContext)
  const { AllAdmin, allAdmin, progress } = Context
  const [showAdminProps, setShowAdminProps] = useState(true);
  useEffect(() => {
    AllAdmin()
  }, [])

  return <>{
    progress === 100 && <div>
      <div className='d-flex justify-content-evenly flex-wrap mt-2'>
        <button className='btn btn-primary' onClick={() => { setShowAdminProps(true) }}>Manage Admin</button>
        <button className='btn btn-warning' onClick={() => { setShowAdminProps(false) }}>Add Admin</button>
      </div>
      {
        showAdminProps ? <>
          <h3 className='text-center my-5 text-secondary'>View All Admin</h3>
          <div className='mt-5 d-flex flex-wrap justify-content-evenly'>
            {
              allAdmin.map((value) => {
                return <ViewAllAdmin key={value._id} value={value} />
              })
            }
          </div>
        </> : <>
          <div className='mt-5'>
            <AddAdmin setShowAdminProps={setShowAdminProps} />
          </div>
        </>
      }
    </div>

  }</>
}
