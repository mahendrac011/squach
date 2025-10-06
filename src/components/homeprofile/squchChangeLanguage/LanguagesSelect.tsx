"use client";
import React from 'react';
import Image from 'next/image';
import Flag1 from "../../../../public/images/usa-flag.png";
import Flag2 from "../../../../public/images/uk-flag.png";
import Flag3 from "../../../../public/images/french-flag.png";
import Flag4 from "../../../../public/images/oromo-flag.png";
import Flag5 from "../../../../public/images/amharic-flag.png";
import Flag6 from "../../../../public/images/swahili-flag.png";
import Flag7 from "../../../../public/images/spain-flag.png";
import Flag8 from "../../../../public/images/brazil-flag.png";

const LanguagesSelect = () => {
    return (
        <div>
            <ul className='d-flex flex-column list-payment list-unstyled m-0'>
                <li>
                    <label className="payment-label d-flex align-items-center">
                        <input type="radio" name="radio" />
                        <div className="list-item d-flex align-items-center flex-grow-1 ">
                            <div className="payment-icon me-2">
                                <Image src={Flag1} alt="" />
                            </div>
                            <b className="payment-ttl d-block">English (USA)</b>
                        </div>
                    </label>

                </li>
                <li>
                    <label className='payment-label d-flex align-items-center'>
                        <input type='radio' name="radio" />
                        <div className='payment-icon'>
                            <Image src={Flag2} alt='' />
                        </div>
                        <div className='flex-grow-1'>
                            <b className='payment-ttl d-block'>English (UK)</b>

                        </div>
                    </label>
                </li>
                <li>
                    <label className='payment-label d-flex align-items-center'>
                        <input type='radio' name="radio" />
                        <div className='payment-icon'>
                            <Image src={Flag3} alt='' />
                        </div>
                        <div className='flex-grow-1'>
                            <b className='payment-ttl d-block'>French</b>

                        </div>
                    </label>
                </li>
                <li>
                    <label className='payment-label d-flex align-items-center'>
                        <input type='radio' name="radio" />
                        <div className='payment-icon'>
                            <Image src={Flag4} alt='' />
                        </div>
                        <div className='flex-grow-1'>
                            <b className='payment-ttl d-block'>Oromo </b>

                        </div>
                    </label>
                </li>
                <li>
                    <label className='payment-label d-flex align-items-center'>
                        <input type='radio' name="radio" />
                        <div className='payment-icon'>
                            <Image src={Flag5} alt='' />
                        </div>
                        <div className='flex-grow-1'>
                            <b className='payment-ttl d-block'>Amharic</b>

                        </div>
                    </label>
                </li>
                <li>
                    <label className='payment-label d-flex align-items-center'>
                        <input type='radio' name="radio" />
                        <div className='payment-icon'>
                            <Image src={Flag6} alt='' />
                        </div>
                        <div className='flex-grow-1'>
                            <b className='payment-ttl d-block'>Swahili </b>

                        </div>
                    </label>
                </li>
                <li>
                    <label className='payment-label d-flex align-items-center'>
                        <input type='radio' name="radio" />
                        <div className='payment-icon'>
                            <Image src={Flag7} alt='' />
                        </div>
                        <div className='flex-grow-1'>
                            <b className='payment-ttl d-block'>Spain </b>

                        </div>
                    </label>
                </li>
                <li>
                    <label className='payment-label d-flex align-items-center'>
                        <input type='radio' name="radio" />
                        <div className='payment-icon'>
                            <Image src={Flag8} alt='' />
                        </div>
                        <div className='flex-grow-1'>
                            <b className='payment-ttl d-block'>Brazil </b>

                        </div>
                    </label>
                </li>
            </ul>
            <div className="text-center">

             <button className='btn btn-primary w-100 '>Save Preferences</button>
            </div>
        </div>
    )
}

export default LanguagesSelect