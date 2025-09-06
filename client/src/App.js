import React, { useEffect, useContext, useState } from 'react'
import Navbar from './Components/Navbar.js';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  // Link
} from "react-router-dom";
import Home from './Components/Home/Home.js';
import Footer from './Components/Footer/Footer';
import Login from './Components/Login/Login';
import SignUp from './Components/Signup/Signup';
import News from './Components/News/News';
import DetailNews from './Components/News/DetailNews.js';
import Event from './Components/Events/Event';
import DetailEvent from './Components/Events/DetailEvent.js';
import AllContext from './context/AllContext.js';
import JobMainComponent from './Components/Jobs/JobMainComponent.js';
import MainGalleryComponent from './Components/Gallary/MainGalleryComponent.js';
import UserDetail from './Components/UserDetail.js/UserDetail.js';
import AboutComponent from './Components/About/AboutComponent.js';
import DiscussionComponents from './Components/Discussion/DiscussionComponents.js';
import PollComponents from './Components/Poll/PollComponents.js';
import ScrollToTop from './Components/ScrollToTop.js';
import FAQCompnents from './Components/FAQ/FAQCompnents.js';
import LoadingBar from 'react-top-loading-bar'
import './App.css'
import { ToastContainer } from 'react-toastify'
import ConteactComponent from './Components/ConteactUs/ConteactComponent.js';
import ChatComponents from './Components/Chat/ChatComponents.js';
import Notification from './Components/Notification/Notification.js';
import NoticeComponents from './Components/Notice/NoticeComponents.js';
import AlumniComponents from './Components/Alumnis/AlumniComponents.js';
import ForgotPassword from './Components/ForgotPassword/ForgotPassword.js';
import ResetPassword from './Components/ForgotPassword/ResetPassword.js';
function App() {
  const context = useContext(AllContext)

  const { view_All_Event, allJob, ShowNews, AllDiscussion, AllPoll, isLogin, Allfaq, AllCommitte, allGallery, progress, userDetail, AllAlumni,userdetail,token ,Allspeech} = context

  useEffect(() => {
    isLogin()
    allJob()
    view_All_Event()
    ShowNews()
    AllDiscussion()
    AllPoll()
    Allfaq()
    AllCommitte()
    allGallery()
    userDetail()
    AllAlumni()
    Allspeech()
    // eslint-disable-next-line
  }, [token])
  return (
    <>
    
      {!userdetail.ban  ? <><Router>
        <Navbar />
        <LoadingBar
          className='color'
          // color='red'
          progress={progress}
        // onLoaderFinished={() => setProgress(0)}
        />
        <ScrollToTop />
        <Switch>
          <Route exact path="/" component={Home} />
          <Route exact path="/home" component={Home} />
          <Route exact path="/gallery" component={MainGalleryComponent} />
          <Route exact path="/login" component={Login} />
          <Route exact path="/signup" component={SignUp} />
          <Route exact path="/news" component={News} />
          <Route exact path="/job" component={JobMainComponent} />
          <Route exact path="/news/:id" render={(props) => <DetailNews {...props} />} />
          <Route exact path="/aboutus" component={AboutComponent} />
          <Route exact path="/event" component={Event} />
          <Route exact path="/event/:id" component={DetailEvent} />
          <Route exact path="/userdetail" component={UserDetail} />
          <Route exact path="/discussion" component={DiscussionComponents} />
          <Route exact path="/Poll" component={PollComponents} />
          <Route exact path="/faq" component={FAQCompnents} />
          <Route exact path="/contactus" component={ConteactComponent} />
          <Route exact path="/message" component={ChatComponents} />
          <Route exact path="/notice" component={NoticeComponents} />
          <Route exact path="/alumnis" component={AlumniComponents} />
          <Route exact path="/forgotpassword" component={ForgotPassword} />
          <Route exact path="/resetpassword" component={ResetPassword} />
          <Route exact path="/youractivity">
            <Notification />
          </Route>



          {/* <Route  path="/detailnews" component={News} /> */}
        </Switch>

      </Router>
        <ToastContainer />
      </> : <div className='mt-5 text-center'>
      <img src={require("./ban.jpeg")} alt="" style={{width:"500px",minheight:"300px"}} />
      <h3 className='text-danger text-center'>Sorry ! you are ban</h3>
      </div>
      }
    </>
  );
}

export default App;
