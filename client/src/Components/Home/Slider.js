import React from 'react'
import '../Home/home.css'

export default function Slider() {
    return (
        <div className='d-flex justify-content-center home ' >
            <div id="carouselExampleIndicators" className="carousel slide" data-ride="carousel" style={{ width: "100%", hrghit: "50%" }}>
                <ol className="carousel-indicators locater" style={{ zIndex: "1", top: "32px" }}>
                    <li data-target="#carouselExampleIndicators" data-slide-to="0" className="active"></li>
                    <li data-target="#carouselExampleIndicators" data-slide-to="1"></li>
                    <li data-target="#carouselExampleIndicators" data-slide-to="2"></li>
                </ol>
                <div className="carousel-inner">
                    <div className="carousel-item active image1  mainBox">
                        <h1 className='textBox colorh1'>Achivments</h1>
                        <h3 className='textBox colorp'>Student of Sutex Bank College of Computer Applications & Science </h3>
                        <p className="textBox colorp">Through out the journey, Our students has not only represent the college at various college level, State level and National level competitions, but also won numerous awards and achivements.</p>

                    </div>
                    <div className="carousel-item image2  mainBox">
                        <h1 className='textBox colorh1'>Our Vision</h1>
                        <h3 className='textBox colorp'>Student of Sutex Bank College of Computer Applications & Science </h3>
                        <p className="textBox colorp">To become a pioneer institute which helps the scociety in its ovarall development by creating and nurturing intellactuals for global leadership</p>

                    </div>
                    <div className="carousel-item image3  mainBox">
                        <h1 className='textBox colorh1'>Infrastructure</h1>
                        <h3 className='textBox colorp'>Student of Sutex Bank College of Computer Applications & Science </h3>
                        <p className="textBox colorp">We have well equiped computer laboratory having internet facility, OHP Rooms as well as Library with various titles of references..</p>
                    </div>
                </div>
                <a className="carousel-control-prev" href="#carouselExampleIndicators" role="button" data-slide="prev">
                    <span className="carousel-control-prev-icon " aria-hidden="true"></span>
                    <span className="sr-only">Previous</span>
                </a>
                <a className="carousel-control-next" href="#carouselExampleIndicators" role="button" data-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="sr-only">Next</span>
                </a>
            </div>

        </div>
    )
}
