import React from 'react'
import './home.css'
import Slide from 'react-reveal/Slide';

function OurResponsibility() {
    return (
        <>

            <div style={{ margin: " 50px 0px" }}>
                <Slide bottom>
                    <h3 className='color_blue text-center' style={{ margin: "0px 0px 50px 0px" }}>OurResponsibility</h3>
                </Slide>
                <div className="container mb-5 text-center">
                    <div className="row mb-5 justify-content-md-center" >
                        <Slide left>
                            <div className="col-sm-3  text-justify mt-2  mx-3 respon ">
                                <img className='' src={require("./Image/03.png")} alt="" srcSet="" style={{ display: "block", margin: "0px auto" }} />
                                <h5>Introduction of College
                                </h5>
                                <p>Sutex Bank College of Computer Applications & Science is one of the premier institutions dedicated to provide quality education</p>
                            </div>
                        </Slide>
                        <Slide top>
                            <div className="col-sm-3 text-justify mt-2 mx-3 respon">
                                <img className='' src={require("./Image/01.png")} alt="" srcSet="" style={{ display: "block", margin: "0px auto" }} />
                                <h5>Surat Education Society</h5>
                                <p>Since its inception in the year 1966, Surat Education Society has been active in accomplishing its aims and objectives to serve the society.</p>
                            </div>
                        </Slide>
                        <Slide right>
                            <div className="col-sm-3 text-justify mt-2  mx-3 respon ">
                                <img className='' src={require("./Image/02.png")} alt="" srcSet="" style={{ display: "block", margin: "0px auto" }} />
                                <h5>Meet our Team & Staff</h5>
                                <p>We have highly qualified faculities with vast experience in both the professional cources which helps students to become successfull in their respective career.</p>
                            </div>
                        </Slide>
                    </div>
                </div>
            </div>
        </>

    )
}

export default OurResponsibility
