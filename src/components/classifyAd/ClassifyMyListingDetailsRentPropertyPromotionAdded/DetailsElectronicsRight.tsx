import Link from 'next/link'
import React from 'react'

const DetailsElectronicsRight = () => {
  return (
    <div className='details-electronic-sec'>
      <div className='top-details-electronic box-card p-16'>
        <h2>Spacious 3-Bedroom Apartment for Rent</h2>
        <p>Welcome to your ideal rental! This almost-new 3-bed, 3-bath home is in a gated community with a pool and green belt, just minutes from downtown Chandler and the 202. Enjoy modern upgrades like recessed LED lighting, tile floors, and a sleek kitchen with SS appliances and granite counters.</p>
        <p  className='my-2' style={{ color: '#9866EE', }}>This ad will expire on 11/07/2025.</p>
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

      <div className='box-card address-box mt-4 p-16'>  
        <div className='address-sec'>
          <div className='paid-promotion d-flex align-items-center justify-content-between mb-2'>
            <h2 className='m-0'>Paid Promotion</h2>
            <Link href="" className='btn btn-white red-color'>Remove</Link>  
          </div> 
          <ul className='list-unstyled p-0 m-0 gap-2 paid-promotion-list w-100'>
            <li className='paid-promotion-list-item'>
              <div className='d-flex p-2 px-3 border rounded-3 align-items-center justify-content-between paid-promotion-list-item-box'>
                <div className='icon me-3'>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_514_292901)">
                    <path d="M11.8375 17.8582L5.83751 20.1551C5.56095 20.2582 5.27032 20.0473 5.28438 19.752L5.61251 13.3348C5.6172 13.2363 5.58438 13.1379 5.52345 13.0582L1.48282 8.06133C1.29532 7.83164 1.40782 7.48945 1.69376 7.40977L7.90001 5.74102C7.99845 5.71289 8.08282 5.65195 8.13438 5.56758L11.6406 0.186328C11.8 -0.0621094 12.1656 -0.0621094 12.325 0.186328L15.8313 5.57227C15.8875 5.65664 15.9719 5.71758 16.0656 5.7457L22.2719 7.41445C22.5578 7.48945 22.6703 7.83633 22.4828 8.06602L18.4469 13.0629C18.3859 13.1426 18.3531 13.241 18.3578 13.3395L18.6859 19.7566C18.7 20.052 18.4094 20.2629 18.1328 20.1598L12.1328 17.8629C12.0344 17.8254 11.9313 17.8254 11.8375 17.8582Z" fill="url(#paint0_linear_514_292901)"/>
                    <path d="M21.3817 2.42388L19.4598 0.502009C19.4036 0.445759 19.3286 0.422321 19.2536 0.431696C19.1786 0.441071 19.1083 0.487946 19.0708 0.553571L17.0879 4.45826C17.0317 4.5567 17.0504 4.67388 17.1301 4.75357C17.177 4.80045 17.2426 4.82388 17.3036 4.82388C17.3458 4.82388 17.3879 4.81451 17.4254 4.79107L21.3254 2.81295C21.3911 2.77545 21.4379 2.70982 21.4473 2.63013C21.4614 2.55513 21.4333 2.48013 21.3817 2.42388ZM6.99107 4.46295L5.00826 0.558259C4.97076 0.492634 4.90513 0.445759 4.82545 0.436384C4.75045 0.427009 4.67076 0.450446 4.6192 0.506696L2.69732 2.42857C2.64107 2.48482 2.61763 2.55982 2.62701 2.63482C2.63638 2.70982 2.68326 2.78013 2.74888 2.81763L6.65357 4.80045C6.69107 4.82388 6.73326 4.83326 6.77545 4.83326C6.84107 4.83326 6.90201 4.80982 6.94888 4.76295C7.02857 4.67857 7.04263 4.5567 6.99107 4.46295ZM13.5864 23.6817L12.227 19.5192C12.2176 19.477 12.1942 19.4395 12.1661 19.4114C12.1192 19.3645 12.0583 19.3411 11.9926 19.3411C11.8801 19.3411 11.7864 19.4161 11.7536 19.5239L10.3942 23.6864C10.3754 23.7614 10.3895 23.8411 10.4364 23.902C10.4833 23.9629 10.5536 24.0004 10.6333 24.0004H13.3473C13.4223 24.0004 13.4973 23.9629 13.5442 23.902C13.5958 23.8364 13.6098 23.7567 13.5864 23.6817Z" fill="url(#paint1_linear_514_292901)"/>
                    </g>
                    <defs>
                    <linearGradient id="paint0_linear_514_292901" x1="11.9821" y1="20.2012" x2="11.9821" y2="0.0152538" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#AE3DBC"/>
                    <stop offset="1" stop-color="#C85DD8"/>
                    </linearGradient>
                    <linearGradient id="paint1_linear_514_292901" x1="12.0373" y1="24.0178" x2="12.0373" y2="0.447499" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#AE3DBC"/>
                    <stop offset="1" stop-color="#C85DD8"/>
                    </linearGradient>
                    <clipPath id="clip0_514_292901">
                    <rect width="24" height="24" fill="white"/>
                    </clipPath>
                    </defs>
                    </svg>


                </div>
                <div className='details-lft me-auto'>
                  <h4 className='m-0'>Featured Ad</h4>
                  <p><small>From 21-03-2025 to 28-03-2025  |  7 Days</small></p>
                </div>
                <div className='detailsr-rgt'>
                  <h2 className='m-0'>₦ 15</h2>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>


      

    </div>
  )
}

export default DetailsElectronicsRight