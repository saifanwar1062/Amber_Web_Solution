import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Navbar from './Navbar'
import Homepage from './Homepage'
import Aboutus from './Aboutus'
import Services from './Services'
import SEO from './SEO'
import SocialMediaMarketing from './SocialMediaMarketing'
import GoogleMetaAds from './GoogleMetaAds'
import Scrolltotop from './Scrolltotop'
import Contact from './Contact'
import Blog from './Blog'
import Customwebsite from './Customwebsite'
import Mobileappdevelopment from './Mobileappdevelopment'
import Ecommercesolution from './Ecommercesolution'
import Footer from './Footer'
import Erpcrmsolution from './Erpcrmsolution'
import Cloudservicesmaintenance from './Cloudservicesmaintenance'
import CaseStudy from './Casestudy'
import Portfolio from './Portfolio'
import Emailmarketing from './Emailmarketing'
import Brandingandgraphic from './Brandingandgraphic'
import Privacypolicy from './Privacypolicy'
import Termsandcondition from './Termsandcondition'
import Socialmediaicon from './Socialmediaicon'
import Whatsapp from './Whatsapp'
// import SocialMedia from './Socialmediaicon'
// import Brochure from './Brochure'
import Timeline from './Timeline'
import Contacthomepage from './Contacthomepage'
import Bookdemo from './Bookdemo'

const AllRoutes = () => {
  return (
    <div>
      <Router>
        <Scrolltotop />
        <Navbar />
        <Whatsapp/>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/aboutus" element={<Aboutus />} />
          <Route path="/services" element={<Services />} />
          <Route path="/SEO" element={<SEO />} />
          <Route path="/SocialMediaMarketing" element={<SocialMediaMarketing />} />
          <Route path="/GoogleMetaAds" element={<GoogleMetaAds />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Blog" element={<Blog />} />
          <Route path="/Customwebsite" element={<Customwebsite />} />
          <Route path="/Mobileappdevelopment" element={<Mobileappdevelopment />} />
          <Route path="/Ecommercesolution" element={<Ecommercesolution />} />
          <Route path='/Erpcrmsolution' element={<Erpcrmsolution/>}/>
          <Route path='/Cloudservicesmaintenance' element={<Cloudservicesmaintenance/>}/>
          <Route path='/Casestudy' element={<CaseStudy/>}/>
          <Route path='/Portfolio' element={<Portfolio/>}/>
          <Route path='/Emailmarketing' element={<Emailmarketing/>}/>
          <Route path='/Brandingandgraphic' element={<Brandingandgraphic/>}/>
           <Route path='/Privacypolicy' element={<Privacypolicy/>}/>
            <Route path='/Termsandcondition' element={<Termsandcondition/>}/>
            <Route path='/Socialmediaicon' element={<Socialmediaicon/>}/>
            <Route path='/Timeline' element={<Timeline/>}/>
              <Route path='/Contacthomepage' element={<Contacthomepage/>}/>
               <Route path='/Bookdemo' element={<Bookdemo/>}/>
        </Routes>
        {/* <SocialMedia/> */}
        {/* <Brochure/> */}
        <Footer />
      </Router>
    </div>
  )
}

export default AllRoutes;