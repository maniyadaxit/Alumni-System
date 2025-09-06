import React, { useContext, useEffect } from 'react'
import AllEvents from './AllEvents'
import Counter from './Counter'
import OurResponsibility from './OurResponsibility'
import Slider from './Slider'
import Slide from 'react-reveal/Slide';
import AllContext from '../../context/AllContext'
import Footer from '../Footer/Footer'
import AboutSpeech from '../About/AboutSpeech'

export default function Home() {
    const Context = useContext(AllContext)
    const {setProgress,userDetail} = Context

    useEffect(() => {
      userDetail()
    }, [])
    


    return (
        <div>
            <Slider />
            <AllEvents />
            <Counter />
            <OurResponsibility />  
            <AboutSpeech />
            <Footer />         
        </div>
    )
}
