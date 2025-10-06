"use client";
import Link from 'next/link';
import Image from "next/image";
import React, { useState } from 'react'
import SouldOut from '../../../../public/images/sould-out.png'

const AreaSelectionRight = () => {
        // State for adults, children, infants, and pets
        const [adults, setAdults] = useState(1);
    
          // Functions for incrementing and decrementing the counter values
          const increment = (setter, value) => setter(value + 1);
          const decrement = (setter, value) => setter(value > 0 ? value - 1 : 0);
        
      

  return (
    <div className='area-selection-sec box-card p-24'>
        <div className='area-counter-top-box d-flex align-items-center gap-2 justify-content-between mb-2'>
            <div className='left-box'>
                <div className='border-area'>
                    <h6>Couple Box</h6>
                    <ul className='d-flex align-items-center gap-2 p-0 m-0 list-unstyled'>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='text-purple'>$69 </span>
                            <span>for one</span>
                        </li>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='text-purple'>40 </span>
                            <span> seats remaining</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className='counter-box'>
                <form className="">
                    <div className="add-remove-btn-box position-relative d-flex align-items-center">
                        {/* Decrement Button */}
                        <button type="button" onClick={() => decrement(setAdults, adults)} className="remove-btn-box" >
                            <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </button>
                        {/* Input Field */}
                        <input type="text" value={adults} readOnly className="input-box"
                        />
                        {/* Increment Button */}
                        <button type="button" onClick={() => increment(setAdults, adults)} className="add-btn-box" >
                            <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </button>
                    </div>
                </form>
            </div>
        </div>

        <div className='area-box-bottom'>
            <div className='border-area d-flex align-items-center gap-2 justify-content-between mb-2'>
                <div className='left-box'>
                    <h6>Female Box</h6>
                    <ul className='d-flex align-items-center gap-2 p-0 m-0 list-unstyled'>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='text-purple'>$59 </span>
                            <span>for one</span>
                        </li>
                    </ul>
                </div>
                <div className='right-box'>
                    <div className='top-count flex-column d-flex justify-content-center align-items-center text-center'>
                        <div className='text-top-box d-flex align-items-center gap-1'>
                            <span className='text-red'>10</span>/<span>40</span>
                        </div>
                        <p>Available seats</p>
                    </div>
                </div>
            </div>
            <div className='border-area d-flex align-items-center gap-2 justify-content-between mb-2'>
                <div className='left-box'>
                    <h6>Male Box</h6>
                    <ul className='d-flex align-items-center gap-2 p-0 m-0 list-unstyled'>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='text-purple'>$89 </span>
                            <span>for one</span>
                        </li>
                    </ul>
                </div>
                <div className='right-box'>
                    <div className='top-count  flex-column d-flex justify-content-center align-items-center text-center'>
                        <div className='text-top-box d-flex align-items-center gap-1'>
                            <span className='text-yellow'>20</span>/<span>40</span>
                        </div>
                        <p>Available seats</p>
                    </div>
                </div>
            </div>
            <div className='border-area d-flex align-items-center gap-2 justify-content-between mb-2'>
                <div className='left-box'>
                    <h6>Family Box</h6>
                    <ul className='d-flex align-items-center gap-2 p-0 m-0 list-unstyled'>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='text-purple'>$39 </span>
                            <span>for one</span>
                        </li>
                    </ul>
                </div>
                <div className='right-box'>
                    <div className='top-count  flex-column d-flex justify-content-center align-items-center text-center'>
                        <div className='text-top-box d-flex align-items-center gap-1'>
                            <span className='text-purple'>80</span>/<span>150</span>
                        </div>
                        <p>Available seats</p>
                    </div>
                </div>
            </div>
            <div className='border-area d-flex align-items-center gap-2 justify-content-between mb-2'>
                <div className='left-box'>
                    <ul className='d-flex align-items-center gap-2 p-0 m-0 list-unstyled justify-content-start'>
                        <li>
                            <Image src={SouldOut} alt=''></Image>
                        </li>
                        <li className='d-flex align-items-center gap-1 flex-column text-start'>
                            <span className='text-grey d-block'>Experience Box</span>
                            <span className='text-start w-100'>$19 for one</span>
                        </li>
                    </ul>
                </div>
                <div className='right-box'>
                    <div className='top-count d-flex  flex-column justify-content-center align-items-center text-center'>
                        <div className='text-top-box d-flex align-items-center gap-1'>
                            <span className='text-grey'>0</span>/<span>250</span>
                        </div>
                        <p>Available seats</p>
                    </div>
                </div>
            </div>
        </div>
        <div className='bottom-button-box mt-4'>
            <Link href="" className='btn btn-primary w-100'>Proceed to Checkout</Link>
        </div>
    </div>
  )
}

export default AreaSelectionRight