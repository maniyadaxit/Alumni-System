import React, { useContext } from 'react'
import Event from './Event'
import './home.css'
import { Button, Carousel } from 'react-bootstrap';
import AllContext from '../../context/AllContext';

function AllEvents() {

    const { event } = useContext(AllContext);


    return (
        <>
            <div className='allevents pb-5'>
                <h4 className='text-center mt-3 mb-4'>All Eventes</h4>
                <Carousel>
                    {
                        event.map((value,index) => {
                            return <Carousel.Item key={index}>
                                <Event value={value} />
                            </Carousel.Item>
                        })
                    }
                </Carousel>

            </div>
        </>
    )
}

export default AllEvents
