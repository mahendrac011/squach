"use client";
import Image from "next/image";
import EventsRecommended01 from '../../../../public/images/events-recommended-01.png'
import { Button } from "react-bootstrap";
// import ContinueBookingModal from "./ContinueBookingModal";
// import { useState } from "react";
import Link from "next/link";

const EventHosts = () => {
    // const [showBooking, setShowBooking] = useState(false);

    // const handleBooking = () => {
    //     setShowBooking(true);
    // };
    
    // const handleCloseAll = () => {
    //     setShowBooking(false);
    // };


  return (
    <div className='event-hosts-sec mt-4'>
        <div className='box-card mb-4 p-24'> 
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2">
                <h6 className="mb-0">Posted By</h6>
            </div>
            <div className='event-hosts-details mt-3'>
                <div className="event-host-box d-flex align-items-center justify-content-between gap-2 border p-2 rounded-3">
                    <div className='left-img-box d-flex align-items-center gap-2'>
                        <div className='img'>
                            <Image src={EventsRecommended01} alt=""></Image>
                        </div>
                        <div className='text'>
                            <h6>Kwame</h6>
                            <p>From : Lagos, Nigeria <span className='text-green d-block'><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="12" height="12" rx="6" fill="#20A66A"/><path d="M5.68266 6.20992L5.26266 5.78992C5.20266 5.72992 5.13266 5.69992 5.05266 5.69992C4.97266 5.69992 4.90266 5.72992 4.84266 5.78992C4.78266 5.84992 4.75266 5.92122 4.75266 6.00382C4.75266 6.08642 4.78266 6.15762 4.84266 6.21742L5.47266 6.85492C5.53266 6.91492 5.60266 6.94492 5.68266 6.94492C5.76266 6.94492 5.83266 6.91492 5.89266 6.85492L7.16766 5.57992C7.22766 5.51992 7.25766 5.44872 7.25766 5.36632C7.25766 5.28392 7.22766 5.21262 7.16766 5.15242C7.10766 5.09222 7.03646 5.06222 6.95406 5.06242C6.87166 5.06262 6.80036 5.09262 6.74016 5.15242L5.68266 6.20992ZM5.99766 8.96992C5.96266 8.96992 5.93016 8.96742 5.90016 8.96242C5.87016 8.95742 5.84016 8.94992 5.81016 8.93992C5.13516 8.71492 4.59766 8.29872 4.19766 7.69132C3.79766 7.08392 3.59766 6.43012 3.59766 5.72992V4.31242C3.59766 4.18742 3.63396 4.07492 3.70656 3.97492C3.77916 3.87492 3.87286 3.80242 3.98766 3.75742L5.78766 3.08242C5.85766 3.05742 5.92766 3.04492 5.99766 3.04492C6.06766 3.04492 6.13766 3.05742 6.20766 3.08242L8.00766 3.75742C8.12266 3.80242 8.21646 3.87492 8.28906 3.97492C8.36166 4.07492 8.39786 4.18742 8.39766 4.31242V5.72992C8.39766 6.42992 8.19766 7.08372 7.79766 7.69132C7.39766 8.29892 6.86016 8.71512 6.18516 8.93992C6.15516 8.94992 6.12516 8.95742 6.09516 8.96242C6.06516 8.96742 6.03266 8.96992 5.99766 8.96992Z" fill="white"/></svg>  Verified User</span></p>
                        </div>
                    </div>
                    <div className="right-text-box txet-end">
                        <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"/><path d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                        <p className="m-0 p-0">5 reviews</p>
                    </div>
                </div>
            </div>
        </div>
        <div className="box-card mb-4 p-0 btn-box-text-sec">
            <ul className="m-0 p-4 bg-light-pink d-flex rounded-0 align-items-center flex-wrap gap-2 justify-content-between list-unstyled">
                <li>You have 3 free posts remaining this month.</li>
                <li><Link href="" className="text-bren-text">new</Link></li>
            </ul>
            <ul className="p-4 m-0 d-flex align-items-center flex-lg-nowrap flex-wrap gap-2 list-unstyled">
                <li className="w-100">
                    <Button type="button" className="btn btn-primary btn-grey w-100">Save as Draft</Button>
                </li>
                <li className="w-100">
                    <Button type="button" className="btn btn-primary w-100 px-3">Publish Ad  (₦0)</Button>
                </li>
            </ul>
        </div>
        {/* <div className="w-100 btn-bottom-box">
            <Button type="button" className="btn btn-primary w-100" onClick={handleBooking} >Book Now</Button>
        </div>
        <ContinueBookingModal show={showBooking} handleClose={handleCloseAll}/> */}
    </div>
  )
}

export default EventHosts