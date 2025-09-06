import React, { useEffect } from 'react';
import About from './About';
import Counter from '../Home/Counter'
import Commite from './Commite';
import { useContext } from 'react';
import AllContext from '../../context/AllContext';

export default function AboutComponent() {

   


   return <div>
      <div className='newsbox'>
         <div className='text-center Add_News' >
            <h1>About Us</h1>
            <p>Alumni Needs enables you to harness the power of your alumni network. Whatever may be the need
            </p>
            <a href="#about1" style={{color:"white"}}><i className="fas fa-chevron-circle-down" style={{fontSize:"2em"}}></i></a>
         </div>
      </div>
      <div className='my-5 text-center' id='about1'>
      <h1 style={{visibility:"hidden"}}>About Us</h1>
      </div>
      <div className='my-5' >
      <About />
      <Counter />
      <Commite />
      </div>
   </div>
}
