"use client";
import React from 'react'
import Image from "next/image";
import EventsLogoSocial from '../../../../public/images/events-logo-social.png'

const DetailsIfnotJoinedYet = () => {
  return (
    <div className='details-yet-sec'>
        <div className='inner-details-yet'>
            <div className="text-items position-relative d-flex align-items-end gap-md-4 gap-2 px-40 pb-4">
                <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                    <div className="logo-box">
                        <Image src={EventsLogoSocial} alt=''></Image> 
                    </div>
                </div>
                <div className="txet-box-bottom position-relative p-0">
                    <div className="tp-heading-img-top mb-2 pt-2">
                        <h3>Unity Social Network</h3>
                        <h4>By <strong>John Doe</strong></h4>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default DetailsIfnotJoinedYet