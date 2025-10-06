import Link from 'next/link'
import React from 'react'
import RecommendedForYou from './RecommendedForYou'
import EventBookingDetails from './EventBookingDetails'

const DetailsElectronicsRight = () => {
  return (
    <div className='details-electronic-sec'>
      <div className='top-details-electronic box-card p-16'>
        <h2>Siberian Husky Available for Event Rentals</h2>
        <p>This charming 4-year-old male Siberian Husky is available for rent for special events, photo shoots, or promotional appearances. He is active, healthy, and full of energy, with striking blue eyes, a thick double coat, and classic Husky markings. Perfect for adding a unique and memorable touch to your occasion.</p>

        <div className='specification-sec'>
          <div className='row'>
            <div className='col-md-12'>
                <h2>Pet Details</h2>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Pet Category</h5>
                <h6>Pet</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Pet Type</h5>
                <h6>Dog</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Breed</h5>
                <h6>Husky</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Age</h5>
                <h6>14 yr</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Vaccinated Status</h5>
                <h6>Yes</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Health Status</h5>
                <h6>Healthy</h6>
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