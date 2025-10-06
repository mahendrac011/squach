"use client"
import Image from 'next/image'
import React from 'react'
import { Nav } from 'react-bootstrap';

import ReminderImg1 from "../../../../public/images/bell-icon.png";
import ReminderImg2 from "../../../../public/images/changedate-icon.png";
import ReminderImg3 from "../../../../public/images/support-icon.png";
import ReminderImg4 from "../../../../public/images/cancel-book-icon.png";



const ReminderBlock = () => {
  return (
    <>
     <div className='card-reminder-block'>
                <div className='card-booking'>                 
                 
                        <Nav.Item>
                            <Nav.Link href="" eventKey="first">
                                <div className='Tabbox'>
                                    <Image src={ReminderImg1} alt='' />
                                    <p className='m-0'>Set Reminder</p>
                                </div>
                            </Nav.Link>
                        </Nav.Item>

                        <Nav.Item>
                            <Nav.Link href="" eventKey="second">
                                <div className='Tabbox'>
                                    <Image src={ReminderImg2} alt='' />
                                    <p className='m-0'>Change Dates</p>
                                </div>
                            </Nav.Link>
                        </Nav.Item>

                        <Nav.Item>
                            <Nav.Link href="" eventKey="third">
                                <div className='Tabbox'>
                                    <Image src={ReminderImg3} alt='' />
                                    <p className='m-0'>Get Support</p>
                                </div>
                            </Nav.Link>
                        </Nav.Item>

                        <Nav.Item>
                            <Nav.Link href="" eventKey="four">
                                <div className='Tabbox'>
                                    <Image src={ReminderImg4} alt='' />
                                    <p className='m-0'>Cancel Booking</p>
                                </div>
                            </Nav.Link>
                        </Nav.Item>

                                   

                </div>
            </div>
  </>
  )
}

export default ReminderBlock