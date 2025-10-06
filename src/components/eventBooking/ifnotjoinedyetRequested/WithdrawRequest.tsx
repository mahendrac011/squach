"use client";
import React from 'react'
import Image from "next/image";
import WelcomImg from "../../../../public/images/welcom-img.png"
import Link from 'next/link';
const WithdrawRequest = () => {
  return (
    <div className='box-card withdraw-sec mb-4 p-24 bg-light-purple'>
        <div className='withdraw-box position-relative text-start'>
            <div className='img-text d-flex align-items-center gap-2'>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.5 8C15.5 8.64 14.7137 9.1675 14.5562 9.7575C14.3937 10.3675 14.805 11.2175 14.4963 11.7513C14.1825 12.2938 13.2387 12.3588 12.7987 12.7987C12.3588 13.2387 12.2938 14.1825 11.7513 14.4963C11.2175 14.805 10.3675 14.3937 9.7575 14.5562C9.1675 14.7137 8.64 15.5 8 15.5C7.36 15.5 6.8325 14.7137 6.2425 14.5562C5.6325 14.3937 4.7825 14.805 4.24875 14.4963C3.70625 14.1825 3.64125 13.2387 3.20125 12.7987C2.76125 12.3588 1.8175 12.2938 1.50375 11.7513C1.195 11.2175 1.60625 10.3675 1.44375 9.7575C1.28625 9.1675 0.5 8.64 0.5 8C0.5 7.36 1.28625 6.8325 1.44375 6.2425C1.60625 5.6325 1.195 4.7825 1.50375 4.24875C1.8175 3.70625 2.76125 3.64125 3.20125 3.20125C3.64125 2.76125 3.70625 1.8175 4.24875 1.50375C4.7825 1.195 5.6325 1.60625 6.2425 1.44375C6.8325 1.28625 7.36 0.5 8 0.5C8.64 0.5 9.1675 1.28625 9.7575 1.44375C10.3675 1.60625 11.2175 1.195 11.7513 1.50375C12.2938 1.8175 12.3588 2.76125 12.7987 3.20125C13.2387 3.64125 14.1825 3.70625 14.4963 4.24875C14.805 4.7825 14.3937 5.6325 14.5562 6.2425C14.7137 6.8325 15.5 7.36 15.5 8Z" fill="#20A66A"/><path d="M10.1674 5.76535L7.31242 8.62035L5.83242 7.1416C5.51117 6.82035 4.98992 6.82035 4.66867 7.1416C4.34742 7.46285 4.34742 7.9841 4.66867 8.30535L6.74492 10.3816C7.05742 10.6941 7.56492 10.6941 7.87742 10.3816L11.3299 6.9291C11.6512 6.60785 11.6512 6.0866 11.3299 5.76535C11.0087 5.4441 10.4887 5.4441 10.1674 5.76535Z" fill="#FFFCEE"/></svg>
              <span>Joining Request Sent!</span>
            </div>
            <p>We’ve notified the community admin, and your approval is just a step away. You’ll get a notification as soon as they review and accept your request. Thanks for your patience!</p>
            <Link href="" className='btn btn-primary bg-white mt-0 border-0 w-100'>Withdraw Request </Link>
        </div>
    </div>
  )
}

export default WithdrawRequest