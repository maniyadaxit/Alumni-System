import React, { useContext, useEffect } from 'react'
import './App.css';
import Sidebar from './Components/Sidebar/Sidebar';
import { ToastContainer } from 'react-toastify'
import {
  BrowserRouter as Router,
  Route,
  Switch,
  // Link
} from "react-router-dom";
import AllContext from './Context/AllContext';
import Login from './Components/Login/Login';
import { useState } from 'react';
import LoadingBar from 'react-top-loading-bar'
import ForgotPassword from './Components/Forgotpassword/ForgotPassword';
import ResetPassword from './Components/Forgotpassword/ResetPassword';

function App() {
  // const [progress, setProgress] = useState(0)
  const Context = useContext(AllContext)
  const { AllAdmin, Alluser, AllCommitte, token, AllJob,  AllNews ,AllEvent,All_Gallery,AllPoll,progress, setProgress,color,isLogin,AllFaq,AllContect,AllNotice,Allspeech} = Context
  

  useEffect(() => {
    isLogin()
    AllJob()
    AllAdmin()
    Alluser()
    AllCommitte()
    AllNews()
    AllEvent()
    All_Gallery()
    AllPoll()
    AllFaq()
    AllContect()
    AllNotice()
    Allspeech()
  }, [token])

  // console.log(token)
  return (
    <div>
       <ToastContainer />
      <Router>
        <Switch>
          <Route exact path="/forgotpassword" component={ForgotPassword} />
          <Route exact path="/resetpassword" component={ResetPassword} />
          {
            token !== 0 ? <><Sidebar setProgress={setProgress} /> <LoadingBar
            className='color'
            // color='red'
            progress={progress}
            // onLoaderFinished={() => setProgress(0)}
          /></> : <><LoadingBar
          className='color'
          // color='red'
          progress={progress}
          // onLoaderFinished={() => setProgress(0)}
        /><Login /></>
          }
        </Switch>
      </Router>
     
    </div>
  );
}

export default App;
