import Link from 'next/link'
import React from 'react'
import RecommendedForYou from './RecommendedForYou'

const DetailsElectronicsRight = () => {
  return (
    <div className='details-electronic-sec'>
      <div className='top-details-electronic box-card p-16'>
        <h2>Spacious 3-Bedroom Apartment for Rent</h2>
        <p>Welcome to your ideal rental! This almost-new 3-bed, 3-bath home is in a gated community with a pool and green belt, just minutes from downtown Chandler and the 202. Enjoy modern upgrades like recessed LED lighting, tile floors, and a sleek kitchen with SS appliances and granite counters.</p>

        <div className='specification-sec'>
          <div className='row'>
            <div className='col-md-12'>
                <h2>Property Details</h2>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Property Category</h5>
                <h6>House / Apartment</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Property Type</h5>
                <h6>House & Villa</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Listing Type</h5>
                <h6>Rent</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Project Status</h5>
                <h6>Ready To Move</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Furnishing</h5>
                <h6>Semi-Furnished</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Car Parking</h5>
                <h6>Yes</h6>
              </div>
            </div>
            <div className='col-md-12'>
              <Link href="" className='btn-show'>Show More</Link>
            </div>
          </div>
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