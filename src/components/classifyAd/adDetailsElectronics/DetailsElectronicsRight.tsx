import Link from 'next/link'
import React from 'react'
import RecommendedForYou from './RecommendedForYou'

const DetailsElectronicsRight = () => {
  return (
    <div className='details-electronic-sec'>
      <div className='top-details-electronic box-card p-16'>
        <h2>Apple iPad Air 128 GB</h2>
        <p>Selling my Red iPhone 5s in great condition. It comes with 16GB RAM and 128GB storage, offering smooth performance and plenty of space. The vibrant red color makes it stand out, and it's perfect as a backup phone or for everyday use. Battery is good, and the phone is well-maintained with no major damage. A solid, budget-friendly choice for Apple lovers. Message me for details or to check it out!</p>

        <div className='specification-sec'>
          <div className='row'>
            <div className='col-md-12'>
                <h2>Specifications</h2>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Electronics Category</h5>
                <h6>Smartphone</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>RAM</h5>
                <h6>8 GB</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Storage</h5>
                <h6>128 GB</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Brand</h5>
                <h6>Apple</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Model</h5>
                <h6>Iphone 5s</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Warranty</h5>
                <h6>Under Warranty</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Condition</h5>
                <h6>Like New</h6>
              </div>
            </div>
            <div className='col-lg-4 col-md-6'>
              <div className='specification-box mb-24'>
                <h5>Listing Type</h5>
                <h6>Sell</h6>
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