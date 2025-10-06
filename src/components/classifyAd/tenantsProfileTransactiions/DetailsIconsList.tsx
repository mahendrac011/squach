import React from 'react'

const DetailsIconsList = () => {
  return (
    <div className='profile-resume-details px-40 mb-4'>
      <div className='row'>
        <div className='col-md-4 col-6 mb-3'>
          <div className='profile-details'>
            <p>Date of Birth</p>
            <h5>05-08-1999</h5>
          </div>
        </div>
        <div className='col-md-4 col-6 mb-3'>
          <div className='profile-details'>
            <p>Gender</p>
            <h5>Male</h5>
          </div>
        </div>
        <div className='col-md-4 col-6 mb-3'>
          <div className='profile-details'>
            <p>Date of Agreement </p>
            <h5>15-05-2025</h5>
          </div>
        </div>
        <div className='col-md-4 col-6 mb-3'>
          <div className='profile-details'>
            <p>Next Rent Date </p>
            <h5>15-07-2025</h5>
          </div>
        </div>
        <div className='col-md-4 col-6 mb-3'>
          <div className='profile-details'>
            <p>Security Deposited </p>
            <h5><span className='text-green'><sup>₦</sup>24,000</span></h5>
          </div>
        </div>
        <div className='col-md-4 col-6 mb-3'>
          <div className='profile-details'>
            <p>Apartment Rent </p>
            <h5><sup>₦</sup>12,000</h5>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetailsIconsList