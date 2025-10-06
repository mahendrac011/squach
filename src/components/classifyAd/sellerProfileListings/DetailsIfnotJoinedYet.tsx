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
                        <h3>Kwame</h3>
                        <h4>From : Lagos, Nigeria</h4>
                    </div>
                    <div className='right-box-text'>
                        <span className='d-flex align-items-center gap-2 text-green fw-bold'>
                            <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><rect y="0.5" width="24" height="24" rx="12" fill="#20A66A"/><path d="M11.3692 12.9198L10.5292 12.0798C10.4092 11.9598 10.2692 11.8998 10.1092 11.8998C9.94922 11.8998 9.80922 11.9598 9.68922 12.0798C9.56922 12.1998 9.50922 12.3424 9.50922 12.5076C9.50922 12.6728 9.56922 12.8152 9.68922 12.9348L10.9492 14.2098C11.0692 14.3298 11.2092 14.3898 11.3692 14.3898C11.5292 14.3898 11.6692 14.3298 11.7892 14.2098L14.3392 11.6598C14.4592 11.5398 14.5192 11.3974 14.5192 11.2326C14.5192 11.0678 14.4592 10.9252 14.3392 10.8048C14.2192 10.6844 14.0768 10.6244 13.912 10.6248C13.7472 10.6252 13.6046 10.6852 13.4842 10.8048L11.3692 12.9198ZM11.9992 18.4398C11.9292 18.4398 11.8642 18.4348 11.8042 18.4248C11.7442 18.4148 11.6842 18.3998 11.6242 18.3798C10.2742 17.9298 9.19922 17.0974 8.39922 15.8826C7.59922 14.6678 7.19922 13.3602 7.19922 11.9598V9.12484C7.19922 8.87484 7.27182 8.64984 7.41702 8.44984C7.56222 8.24984 7.74962 8.10484 7.97922 8.01484L11.5792 6.66484C11.7192 6.61484 11.8592 6.58984 11.9992 6.58984C12.1392 6.58984 12.2792 6.61484 12.4192 6.66484L16.0192 8.01484C16.2492 8.10484 16.4368 8.24984 16.582 8.44984C16.7272 8.64984 16.7996 8.87484 16.7992 9.12484V11.9598C16.7992 13.3598 16.3992 14.6674 15.5992 15.8826C14.7992 17.0978 13.7242 17.9302 12.3742 18.3798C12.3142 18.3998 12.2542 18.4148 12.1942 18.4248C12.1342 18.4348 12.0692 18.4398 11.9992 18.4398Z" fill="white"/></svg>
                            Verified
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default DetailsIfnotJoinedYet