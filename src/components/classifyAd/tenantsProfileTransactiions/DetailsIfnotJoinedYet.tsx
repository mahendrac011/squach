"use client";
import React from 'react'
import Image from "next/image";
import EventsLogoSocial from '../../../../public/images/classifyaddAdmin.png'

const DetailsIfnotJoinedYet = () => {
  return (
    <div className='details-yet-sec classify-details-admin-box'>
        <div className='inner-details-yet '>
            <div className="text-items position-relative d-flex align-items-end gap-md-4 gap-2 px-40 pb-5">
                <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                    <div className="logo-box border-0">
                        <Image src={EventsLogoSocial} alt='' width="100"></Image> 
                    </div>
                </div>
                <div className="txet-box-bottom position-relative p-0 d-flex align-items-center gap-2 justify-content-between w-100">
                    <div className="tp-heading-img-top mb-0 pt-0">
                        <h3>Carlos Motalo</h3>
                        <h4>From : Lagos, Nigeria</h4>
                    </div>
                    <div className='right-box-text'>
                        <div className='rating-box-bulding d-flex align-items-center gap-1'>
                            <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12.5" r="12" fill="#DB8AE8"/><path d="M13.1533 6.84172L14.3266 9.18839C14.4866 9.51505 14.9133 9.82839 15.2733 9.88839L17.3999 10.2417C18.7599 10.4684 19.0799 11.4551 18.0999 12.4284L16.4466 14.0817C16.1666 14.3617 16.0133 14.9017 16.0999 15.2884L16.5733 17.3351C16.9466 18.9551 16.0866 19.5817 14.6533 18.7351L12.6599 17.5551C12.2999 17.3417 11.7066 17.3417 11.3399 17.5551L9.34661 18.7351C7.91994 19.5817 7.05327 18.9484 7.42661 17.3351L7.89994 15.2884C7.98661 14.9017 7.83327 14.3617 7.55327 14.0817L5.89994 12.4284C4.92661 11.4551 5.23994 10.4684 6.59994 10.2417L8.72661 9.88839C9.07994 9.82839 9.50661 9.51505 9.66661 9.18839L10.8399 6.84172C11.4799 5.56839 12.5199 5.56839 13.1533 6.84172Z" fill="white"/></svg>
                            <strong>4.2</strong>
                        </div>
                        <span className='d-block'><strong>Ratings</strong></span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default DetailsIfnotJoinedYet