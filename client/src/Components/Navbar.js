import React, { useContext, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import AllContext from '../context/AllContext'
import './Navbar/navbar.css'
import Slide from 'react-reveal/Slide';
// import Wobble from 'react-reveal/Wobble';

function Navbar() {
  const location = useLocation()
  const context = useContext(AllContext)
  const { show, setshow, token, userdetail, userDetail } = context

  useEffect(() => {

    if (token === null) {
      setshow(true)
    } else {
      userDetail()
      setshow(false)
    }

    // eslint-disable-next-line
  }, [token])
  useEffect(() => {
    document.title = `Alumani/${location.pathname.split("/")[1] === "" ? "Home" : location.pathname.split("/")[1]}`
  }, [location.pathname])


  return (
    <>
      {/* top header */}
      <div className='p-3 d-flex justify-content-center align-items-center justify-content-around flex-wrap ' style={{ backgroundColor: "#1d2a57", height: "auto", color: "white" }}>
        <Slide top>

          <Link to="/userdetail">
            {
              !show && <><img src={`http://localhost:8000/public/images/user/${userdetail.image}`} alt="" style={{ width: " 35px", height: "36px", borderRadius: "100px" }} />
                <span className='mx-2 text-white'>{userdetail.fname?.toUpperCase() + " " + userdetail.lname?.toUpperCase()}</span></>
            }
          </Link>
          <h6 className='m-1'>Email:<span> alumni2022@gmail.com</span> </h6>
          <h6 className='px-5 m-1'>PhoneNo:<span>    9876567856</span> </h6>
          <form className="form-inline my-2 my-lg-0 navbtn m-1">
            {/* login and signupp button */}
            {show || JSON.parse(localStorage.getItem('auth-token')) == null ? <><Link className="btn btn-primary my-2 my-sm-0 mx-2" role="button" to="/login" style={{ width: "5rem", borderRadius: "19px", backgroundColor: "#ffc107", color: "#1d2a57" }}>LogIn</Link>
              <Link className="btn btn-light my-2 my-sm-0" role="button" to="/signup" style={{ width: "5rem", borderRadius: "19px", backgroundColor: "#ffffff" }}>SignUp</Link></> : <Link className="btn btn-light my-2 my-sm-0" role="button" to="/login" onClick={() => { localStorage.removeItem('auth-token'); setshow(true) }} style={{ width: "5rem", borderRadius: "19px", backgroundColor: "#ffffff" }}>logout</Link>}
          </form>
        </Slide>
      </div>
      {/* navbar */}

      <div style={{ color: "#1d2a57", position: "sticky", top: "0", width: "100%", zIndex: "13" }}>
        <nav className=" navbar navbar-expand-lg navbar-light mynavs" style={{ backgroundColor: "#ffc107"/* , boxShadow: "0px 0px 10px 2px gray" */, padding: "13px 2%" }}>
          <Link className="navbar-brand mx-1" to="/"><Slide left><img src={require("./Navbar/logo.png")} alt="" style={{ width: "13vw", minWidth: "140px" }} /></Slide></Link>
          <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent-333"
            aria-controls="navbarSupportedContent-333" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <Slide right>
            <div className="collapse navbar-collapse" id="navbarSupportedContent-333" >
              <ul className="navbar-nav mr-auto text-center Nav_menu co-lg-3" >
                <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                  <Link className={`nav-link  Nav-text ${location.pathname === "/" || location.pathname === "/home" ? "cust-active" : ''}`} to="/">Home
                  </Link>
                </li>

                <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                  <Link className={`nav-link  Nav-text ${location.pathname === "/news" && "cust-active"}`} to="/news">News
                  </Link>
                </li>
                <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                  <Link className={`nav-link  Nav-text ${location.pathname === "/gallery" && "cust-active"}`} to="/gallery">Gallery
                  </Link>
                </li>

                {show || JSON.parse(localStorage.getItem('auth-token')) == null ? <>
                  {/* <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                    <Link className={`nav-link  Nav-text ${location.pathname === "/blog" && "cust-active"}`} to="/blog">Blog
                    </Link>
                  </li> */}
                  <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                    <Link className={`nav-link  Nav-text ${location.pathname === "/faq" && "cust-active"}`} to="/faq">FAQ
                    </Link>
                  </li>
                  <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                    <Link className={`nav-link  Nav-text ${location.pathname === "/contactus" && "cust-active"}`} to="/contactus">Contact
                    </Link>
                  </li>
                  <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                    <Link className={`nav-link  Nav-text ${location.pathname === "/aboutus" && "cust-active"}`} to="/aboutus">About
                    </Link></li>

                </> :
                  <>
                    <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                      <Link className={`nav-link  Nav-text ${location.pathname === "/event" && "cust-active"}`} to="/event">Event
                      </Link>
                    </li>
                    <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                      <Link className={`nav-link  Nav-text ${location.pathname === "/job" && "cust-active"}`} to="/job">Job
                      </Link>
                    </li>

                    {/* <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                    <a className={`nav-link  Nav-text `} rel="noreferrer" href="http://localhost:3001/" target="_blank">Dashboard
                    </a>
                  </li> */}
                    <li className="nav-item dropdown   Nav_menu" style={{ cursor: "pointer", padding: "10px 0px 0px 15px" }}>
                      <p className={`nav-link dropdown-toggle  Nav-text ${location.pathname === "/blog" || location.pathname === "/aboutus" || location.pathname === "/contactus" || location.pathname === "/faq" ? "cust-active" : ""}`} id="navbarDropdownMenuLink-333" data-toggle="dropdown"
                        aria-haspopup="true" aria-expanded="false">About{location.pathname === "/blog" || location.pathname === "/aboutus" || location.pathname === "/contactus" || location.pathname === "/faq" ? `(${location.pathname})` : null}
                      </p>
                      <div className="dropdown-menu dropdown-default" aria-labelledby="navbarDropdownMenuLink-333">
                        {/* <Link className="dropdown-item Nav-text" to="/blog">Blog</Link> */}
                        <Link className="dropdown-item Nav-text" to="/aboutus">About Us</Link>
                        <Link className="dropdown-item Nav-text" to="/contactus">Contact Us</Link>
                        <Link className="dropdown-item Nav-text" to="/faq">FAQ</Link>
                      </div>
                    </li>

                    <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                      <Link className={`nav-link  Nav-text ${location.pathname === "/discussion" && "cust-active"}`} to="/discussion">Discussion
                      </Link>
                    </li>
                    <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                      <Link className={`nav-link  Nav-text ${location.pathname === "/Poll" && "cust-active"}`} to="/Poll">Poll
                      </Link>
                    </li>
                    <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                      <Link className={`nav-link  Nav-text ${location.pathname === "/message" && "cust-active"}`} to="/message" >Message<i className="fas fa-comment"></i>
                      </Link>
                    </li>
                    <li className="nav-item Nav_menu position-relative" style={{ padding: "10px 0px 0px 15px" }}>
                      <Link className={`nav-link  Nav-text ${location.pathname === "/youractivity" && "cust-active"}`} to="/youractivity" >Yout Activity
                      </Link>
                    </li>

                    <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                      <Link className={`nav-link  Nav-text ${location.pathname === "/notice" && "cust-active"}`} to="/notice">Notice
                      </Link>
                    </li>
                    <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                      <Link className={`nav-link  Nav-text ${location.pathname === "/alumnis" && "cust-active"}`} to="/alumnis">Alumnis
                      </Link>
                    </li>
                    <li className="nav-item Nav_menu" style={{ padding: "10px 0px 0px 15px" }}>
                      <Link className={`nav-link  Nav-text ${location.pathname === "/userdetail" && "cust-active"}`} to="/userdetail">Detail
                      </Link>
                    </li>
                  </>}
              </ul>
              {/* <div className="my-2 col ourimages"> */}

            </div>
          </Slide>
        </nav>
      </div >


    </>
  )
}

export default Navbar

