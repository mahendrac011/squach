import Link from 'next/link'
import React from 'react'
import RecommendedForYou from './RecommendedForYou'
import EventBookingDetails from './EventBookingDetails'
import LicenseCertification from './LicenseCertification'

const DetailsElectronicsRight = () => {
  return (
    <div className='details-electronic-sec'>
      <div className='top-details-electronic box-card p-16'>
        <h2>Event Support – Skilled Home Repair Services</h2>
        <p>Providing reliable repair and maintenance services for events, including plumbing, electrical setup, carpentry, and general fixes. Ideal for pre-event prep or on-site support. Timely, professional, and quality-assured service for a hassle-free event experience.</p>

        <div className='specification-sec'>
          <div className='row'>
            <div className='col-md-12'>
                <h2>Service Details</h2>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Service</h5>
                <h6>Home & Repairs</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Service Type</h5>
                <h6>On-Site Service</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Availability</h5>
                <h6>Mon, Fri, Sat</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Working Hours</h5>
                <h6>10:00 am - 10:00 pm</h6>
              </div>
            </div>
            <div className='col-md-12'>
              <Link href="" className='btn-show'>Show More</Link>
            </div>
          </div>
        </div>
      </div>
      <div className='box-card address-box mt-4 p-16'>  
        <div className='events-booking-sec'>
           <EventBookingDetails />
        </div>
      </div>
      <div className='box-card license-box mt-4 p-16'> 
        <div className='license-certification-sec'>
          <LicenseCertification />
        </div>
      </div>

      <div className='box-card address-box mt-4 p-16'>  
        <div className='address-sec'>
          <h2>Address</h2>
          <div className='com-address d-flex align-items-center justify-content-between gap-2 flex-md-nowrap flex-wrap'>
            <h4>12 Unity Close, Gwarinpa, Abuja, Nigeria Postal <br />code :- 900108</h4>
            <Link href="" className='btn btn-border'>View on map</Link>
          </div>
        </div>
      </div>

      <div className='recommended-you mt-4 box-card p-16 pe-0'>
        <RecommendedForYou />
      </div>
    </div>
  )
}

export default DetailsElectronicsRight