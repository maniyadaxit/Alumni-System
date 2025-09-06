import React from 'react'
import '../Footer/footer.css'
import Slide from 'react-reveal/Slide';

export default function Footer() {
    return (
        <div className='footer'>
            <div className='bg-blue d-flex justify-content-center align-items-center flex-wrap'>
                <Slide left>
                    <div className='mx-3 my-3 text-center'>
                        <img src={require("../Footer/Image/Footerimg.png")} alt="" srcSet="" />
                        <h4 className='color_orange text-center'>ConteactUs</h4>
                        <i className="fas fa-phone mx-1 color_white p-1 contactUs"><a className='color_white m-2' href="tel:+919327134439" style={{ textDecoration: "none" }}>9327134439</a></i>
                        <i className="fas fa-at color_white p-1 contactUs mx-1"><a className='color_white m-2' href="mailto:alumni2022@gmail.com" style={{ textDecoration: "none" }}>alumni2022@gmail.com</a></i>
                    </div>
                </Slide>
                <Slide right>
                    <div className='mx-3 my-3 text-center' >
                        <h4 className='color_orange text-center'>Sutex Technology</h4>
                        <p className="color_white mx-2">Sutex College Alumni Association Facilitate  Alumni to Stay Connected To Their Alma Matter</p>
                        <p className="color_white mx-2">Sutex College</p>
                    </div>
                </Slide>
                <Slide top>
                    <div className='mx-3 my-3 text-center'>
                        <h4 className='color_orange text-center'>Get In Touch</h4>
                        <div><i className="fab fa-facebook-square mx-2 color_white social_icon"></i>
                            <i className="fab fa-twitter-square mx-2 color_white social_icon"></i>
                            <i className="fab fa-linkedin mx-2 color_white social_icon"></i>
                            <i className="fab fa-instagram mx-2 color_white social_icon"></i>
                            <i className="fab fa-google mx-2 color_white social_icon"></i></div>
                    </div>
                </Slide>
            </div>
            <div className='alertfooter color_blue text-center'>
                <Slide left>
                    <h6 style={{ display: 'inline-block', margin: "10px 0px" }}><span>&copy;</span>2022 Alumni,All Rights Reserverd.</h6>
                </Slide>
            </div>
        </div>
    )
}
