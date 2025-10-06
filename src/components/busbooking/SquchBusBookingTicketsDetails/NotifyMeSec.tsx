"use client";
import Image from "next/image";
import React from 'react';


import DetailLogo from "../../../../public/images/logo-sm.png";

const NotifyMeSec = () => {
    return (
        <div className='card card-traveling card-donation position-relative card-change-detail mb-3 card-ticket '>
            <div className='d-flex align-items-center'>
                <div className='iconlogo'>
                    <Image src={DetailLogo} alt="" />
                </div>
                <div className='flex-grow-1'>
                    <div className="ttl-donation">Notify Me</div>
                    <p className="m-0">Notify me 20Min before pickup time</p>
                </div>
                <div className='ms-auto'>
                    <div className="form-check">
                        <input className="form-check-input" type="checkbox" value="" checked />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NotifyMeSec
