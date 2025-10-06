"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from 'react'

import LogoIcons from "../../../../public/images/logo-support.png";
import BackLink from "./BackLink";


import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css"

const SupportTickets = () => {
    return (
        <div className='sec-support-splash-screen '>
            <div className='d-flex mb-1'>
                <div className='flex-grow-1'>
                    <div className='w-100'>
                        <div className='d-flex flex-column align-items-start mesge-you accomodation-msg'>
                            <div className='bg-light chat-message'>Sure! coming right away!⏳</div>
                            <div className='bg-light chat-message'>Here’s a 2-day, 3-night trip plan for Tamale starting from Kumasi :</div>
                            <div className='bg-light chat-message w-100'>
                                Day 1: Travel to Tamale and Arrival Activities
                                <ul className="m-0">
                                    <li>
                                        Evening (Night 1):<br></br>
                                        <ul className="m-0 pl-1">
                                            <li>
                                                Depart from Kumasi to Tamale via bus or flight (about 6-8 hours by bus or 1 hour by air).
                                            </li>
                                            <li>Check-in at your hotel or guesthouse (options: Mariam Hotel, Radach Lodge).</li>
                                            <li>Relax and enjoy a local dinner at a nearby restaurant (try TZ with goat meat or Jollof rice).</li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='d-flex mb-1'>
                <div className='flex-grow-1'>
                    <div className='w-100'>
                        <div className='d-flex flex-column align-items-start mesge-you accomodation-msg'>
                            <div className='bg-light chat-message w-100'>
                            Day 2: Explore Tamale
                                <ul className="m-0">
                                    <li>
                                    Morning:<br></br>
                                        <ul className="m-0 pl-1">
                                            <li>
                                            Visit the Tamale Central Market to experience vibrant local culture.
                                            </li>
                                            <li>Explore the Daboya Village for a hands-on experience in traditional smock weaving.</li>
                                            <li>Afternoon:</li>
                                            <li>Have lunch at Wooden Bakery or Choggu Café.</li>
                                            <li>Tour the Centre for National Culture to learn about Northern Ghana's art and crafts.</li>
                                            <li>Evening (Night 2):</li>
                                            <li>Enjoy a cultural evening with local music and dancing.</li>
                                            <li>Dine at The Oasis Restaurant for local and continental cuisine.</li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                           
                        </div>
                    </div>
                </div>
            </div>
            <div className='d-flex mb-1'>
                <div className='flex-grow-1'>
                    <div className='w-100'>
                        <div className='d-flex flex-column align-items-start mesge-you accomodation-msg'>
                            <div className='bg-light chat-message w-100'>
                            Day 3: Day Trip and Return to Kumasi
                                <ul className="m-0">
                                    <li>
                                    Morning:<br></br>
                                        <ul className="m-0 pl-1">
                                            <li>
                                            Visit Mole National Park (2 hours from Tamale) for a safari adventure. Spot elephants, antelopes, and more.
                                            </li>
                                            <li>Return to Tamale for lunch.</li>
                                            <li>Afternoon:</li>
                                            <li>Explore the Zayaa Mosque in Wulugu for its unique architecture.</li>
                                            <li>Shop for souvenirs like smocks and beaded jewelry.
                                            Evening (Night 3):</li>
                                            <li>Evening (Night 2):</li>
                                            <li>Begin your journey back to Kumasi. If flying, take an evening flight. By bus, rest for an overnight journey.</li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                            <div className='bg-light chat-message'>Let me know if you'd like to customize this further!</div>
                            <div className="small">
                            12:54 PM
                            </div>
                           
                        </div>
                    </div>
                </div>
            </div>
            <div className="card-splash-screen">
              <BackLink/>
              <div className='chat-support-head text-center'>
                            <Image src={LogoIcons} alt="" />
                            <h2 className='ttl-support-tickets'>Support Tickets</h2>
                            <p>Need help? Squch Support is here for you. If you’ve faced any issues with our services, you can use this option to contact our support team or report a problem directly to the admin. We're here to assist you.</p>
                        </div>
                        <div className="get-started text-center">
                            <Link href="/squchHome/Accommdation/squchRaiseTicket" className="btn btn-primary">Get Started</Link>
                        </div>
            </div>
        </div>
    )
}

export default SupportTickets
