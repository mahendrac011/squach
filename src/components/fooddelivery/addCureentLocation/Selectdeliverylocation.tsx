"use client";
import React, { useState } from 'react'
import Image from "next/image";
import ImageMap from "../../../../public/images/map-main.jpg";
import ImageSearch from "../../../../public/images/icon-search.svg";
import Link from 'next/link';
import { Button } from 'react-bootstrap';
import SelectDiliveryAddress from './SelectDiliveryAddress';


const Selectdeliverylocation = () => {
         const [showDateChange, setShowDateChange] = useState(false);
    
        return (
        <div className='map-location position-relative'>
            <div className='search-address'>
                <div className='form-group position-relative'>
                    <input type="email" className="form-control" placeholder="Search for a building, street name, or area..." />
                    <button className='search-btn'>
                        <Image src={ImageSearch} alt="Image" />
                    </button>
                </div>
            </div>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4039564.4004512704!2d-1.808970619497727!3d8.606836244323807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1023e1c113185419%3A0xfaae5b301ad19360!2sTogo!5e0!3m2!1sen!2sin!4v1739261996851!5m2!1sen!2sin" width="100%" height="650" loading="lazy"></iframe>
            <div className='card card-confirm-location card-confirm-location-border-radius'>
                <div className='d-md-flex align-items-center'>
                    <div className='flex-grow-1 d-flex'>
                        <div className='icon-location'>
                            <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M17.1829 7.08724C16.3079 3.23724 12.9496 1.50391 9.99959 1.50391C9.99959 1.50391 9.99959 1.50391 9.99126 1.50391C7.04959 1.50391 3.68292 3.22891 2.80792 7.07891C1.83292 11.3789 4.46626 15.0206 6.84959 17.3122C7.73292 18.1622 8.86626 18.5872 9.99959 18.5872C11.1329 18.5872 12.2663 18.1622 13.1413 17.3122C15.5246 15.0206 18.1579 11.3872 17.1829 7.08724ZM9.99959 11.2622C8.54959 11.2622 7.37459 10.0872 7.37459 8.63724C7.37459 7.18724 8.54959 6.01224 9.99959 6.01224C11.4496 6.01224 12.6246 7.18724 12.6246 8.63724C12.6246 10.0872 11.4496 11.2622 9.99959 11.2622Z" fill="#652669" />
                            </svg>

                        </div>
                        <div className='flex-grow-1'>
                            <h3 className='location-ttl'>Volta Regional Museum 
                                <span className='ms-2 wedge-change'  onClick={() => setShowDateChange(true)}>Change</span></h3>
                            <p className='m-0'>Opposite GN Bank, Ho, Volta Region, Ghana Postal Code: VR-061-7895</p>
                        </div>
                    </div>
                    <div className='ms-auto'>
                        <button className='btn btn-primary'>Confirm Location</button>
                    </div>
                </div>
            </div>  
            
           <SelectDiliveryAddress show={showDateChange} handleClose={() => setShowDateChange(false)}/>

        </div>
    )
}

export default Selectdeliverylocation
