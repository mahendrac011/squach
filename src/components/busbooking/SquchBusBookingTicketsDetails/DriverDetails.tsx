import Image from 'next/image'
import React from 'react'
import DriverDp from "../../../../public/images/driver-img.jpg";
import Star from "../../../../public/images/star.png";

const DriverDetails = () => {
  return (
    <>
    <div className="driver-details-sec p-16 bg-white custom-radius">
        <div className="head-details">
<h6 className='head-h6'>Driver Details</h6>
        </div>
        <div className="d-flex align-items-center justify-content-between mt-3">
            <div className="col-lg-4 d-flex align-items-center">

                    <Image src={DriverDp} alt="driver profile" className='profile-img'/> 
               
                <div className="driverinfo mx-3">
<p className='mb-0'>John Doe</p>
<span> Male, 30 Yrs</span>
                </div>
            </div>
            <p className='d-flex align-items-center mb-0 mt-1'>
                            <Image src={Star} alt="Star" className='mx-1'/>
                            4.5 (25K ratings)</p>
        </div>
    </div>
    </>
  )
}

export default DriverDetails