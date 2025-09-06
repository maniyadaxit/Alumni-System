import React from 'react'
import { Link } from 'react-router-dom'

function Event(props) {
    const { value } = props
    // console.log(value)
    return (
        <>
            <div className="container carousel-item active ">
                <img
                    className="eventImages"
                    src={`http://localhost:8000/public/images/events/${value.image}`}
                    alt="First slide"
                />
                <div className='container normalbox my-4' >
                    <h4 className='text-justify'>{value.eventtitle}</h4>
                    <p className='text-justify'>{value.description.slice(0,100)}...</p>
                    {
                        JSON.parse(localStorage.getItem('auth-token'))!= null && <Link className='btn btn-light text-dark' to={`/event/${value._id}`} >Read More</Link>
                    }
                </div>
            </div>
        </>
    )
}

export default Event


{/* <div>

</div>
<div className='normalbox my-4'>
<Carousel.Caption  >
    <h4 >Lorem ipsum dolor sit.</h4>
    <p >Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iste error laudantium sapiente odio facere similique mollitia.</p>
</Carousel.Caption>
</div> */}