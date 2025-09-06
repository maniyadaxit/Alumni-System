import React from 'react';
import './about.css'
import Fade from 'react-reveal/Fade';

export default function About() {
   return <>
      <Fade left>
         <div className="card pb-4 " style={{
            maxWidth: "75%", margin: "100px auto",
            backgroundColor: " #e7e7e7b5", borderRadius: "0px 30px 2px 30px"
         }}>

            <div className="row g-0">
               <div className="col-md-6" style={{ display: "inline-block" }}>
                  <img src={require("./library.jpg")} className="aboutimage rounded-start p-2" alt="..." />
               </div>
               <div className="col-md-6">
                  <div className='text-right yearbody'>
                     <h1 className='year'>2021</h1>
                  </div>

                  <div className="card-body text-justify ">
                     <h2 className="card-title text-primary">Library</h2>
                     <p className="card-text">BMCM has Good libraries with books, online journals/magazines, print journals/magazines, news dailies, Reference Section contains Encyclopedias, books on General Knowledge and Competitive Exams, Dictionaries, previous volumes of journals/magazines and Remote access to thousands of libraries through DELNET and also to various reference & plagiarism software. </p>
                  </div>
               </div>
            </div>


            <div className='container text-justify'>
               <h2 className=' mt-3 text-primary'>Rules for the use of Library</h2>
               <p>
                  - Demand forms for the books required by the students are available at the counter of the library. </p>

               <p> - The dates and timing of demanding and issuing the books to the students placed on the library notice board. Students should act accordingly.</p>

               <p> - At a time students will take 2 books and keep them for 7 days period from the date of issuing the books.</p>

               <p> - Consideration of request for renewal of books will be depended upon availability of books or its demand.</p>

               <p> - The students are required to return the books in a good condition.Drawing lines, writing in the books with pencil / ball pen, folding the pages are strictly prohibited and for this act students are liable for the punishment.</p>

               <p> - For any damage or loss of book/books the students have to pay double the amount of it price/prices.</p>

               <p> - As per the new system students entering in the daily attendance form available at the library counter.</p>

               <p> - Students are expected to maintain peace nad avoid loud talk in the library, switch off their Cell Phones.</p>

            </div>

         </div>
      </Fade>
      <Fade top>
         <div className="card pb-4 " style={{
            maxWidth: "75%", margin: "100px auto",
            backgroundColor: " #e7e7e7b5", borderRadius: "0px 30px 2px 30px"
         }}>
            <div className="row g-0">
               <div className="col-md-6" style={{ display: "inline-block" }}>
                  <img src={require("./lab.jpg")} className="aboutimage rounded-start p-2" alt="..." />
               </div>
               <div className="col-md-6">
                  <div className='text-right yearbody'>
                     <h1 className='year'>2021</h1>
                  </div>
                  <div className="card-body text-justify">
                     <h2 className="card-title text-primary">Computer Lab</h2>
                     <p className="card-text">Well Furnished Computer Lab with 120 Computer in It.System Support Cell provides access to technological resources on campus through a variety of computer labs, classrooms, and IT offices. The world-class infrastructure created on the campus provides an ambiance conducive to stimulate learning. The architecture, the classrooms, the library, the computing facilities, research centers, all blend to provide a holistic learning environment. </p>
                  </div>
               </div>
            </div>
         </div>
      </Fade>
      <Fade right>
         <div className="card pb-4 " style={{
            maxWidth: "75%", margin: "100px auto",
            backgroundColor: " #e7e7e7b5", borderRadius: "0px 30px 2px 30px"
         }}>
            <div className="row g-0">
               <div className="col-md-6" style={{ display: "inline-block" }}>
                  <img src={require("./seminar-hall.jpg")} className="aboutimage rounded-start p-2" alt="..." />
               </div>
               <div className="col-md-6">
                  <div className='text-right yearbody'>
                     <h1 className='year'>2021</h1>
                  </div>
                  <div className="card-body text-justify">
                     <h2 className="card-title text-primary">Seminar Hall</h2>
                     <p className="card-text">Well Furnished Seminar Hall with 120 seats and well equipped with a large screen for presentations and Well Furnished Conference room with 60 seats and well equipped with a large screen for presentations.it has been conducting guest lectures, national and international seminars, conferences,symposia and workshops by eminent speakers/experts from various national and International IITs and Universities.</p>
                  </div>
               </div>
            </div>
         </div>
      </Fade>
      <Fade bottom>
         <div className="card pb-4 " style={{
            maxWidth: "75%", margin: "100px auto",
            backgroundColor: " #e7e7e7b5", borderRadius: "0px 30px 2px 30px"
         }}>
            <div className="row g-0">
               <div className="col-md-6" style={{ display: "inline-block" }}>
                  <img src={require("./sport.jpg")} className="aboutimage rounded-start p-2" alt="..." />
               </div>
               <div className="col-md-6">
                  <div className='text-right yearbody'>
                     <h1 className='year'>2021</h1>
                  </div>
                  <div className="card-body text-justify">
                     <h2 className="card-title text-primary">Sports Facilities</h2>
                     <p className="card-text">Well maintained Cricket playground in campus.Since the inception of BMCM, students have been encouraged to participate in various indoor & outdoor sports activities throughout the year. Facilities such as Cricket Ground, Basketball court, Volleyball Court, Hand Ball Court, Badminton court, Football Field, Table Tennis, Chess, Carom etc are available for the students on campus.</p>
                  </div>
               </div>
            </div>
         </div>
      </Fade>

   </>
}
