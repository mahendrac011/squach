"use client";
import Image from "next/image";
import React, { useState } from 'react'
import EventsNetwork01 from '../../../../public/images/events-network-01.png'
import EventsNetwork02 from '../../../../public/images/events-network-02.png'
import EventsNetwork03 from '../../../../public/images/events-network-03.png'
import EventsNetwork04 from '../../../../public/images/events-network-04.png'

const EventPreviewNetwork = () => {
  return (
  <div className='social-network'>
          <h2>Unity Social Network</h2>
          <p>3a Justice E.P. Sowah Ave, Accra, Ghana</p>
          <div className='social-network-list'>
              <div className='row'>
                  <div className='col-lg-4 col-md-6 mb-4'>
                      <div className='d-flex align-items-center gap-2'>
                          <div className='icons'>
                              <Image src={EventsNetwork01} alt=""></Image>
                          </div>
                          <div className='text'>
                              <p>Monday, June 24, 2025 <span className="d-block">From <span className="text-purple"> 08:00PM  </span>to <span className="text-purple">02:00AM</span></span></p>
                          </div>
                      </div>
                  </div>
                  <div className='col-lg-4 col-md-6 mb-4'>
                      <div className='d-flex align-items-center gap-2'>
                          <div className='icons'>
                              <Image src={EventsNetwork02} alt=""></Image>
                          </div>
                          <div className='text'>
                              <p><span className="text-purple">Privet Event </span> <span className="d-block">For Community Members only </span></p>
                          </div>
                      </div>
                  </div>
                  <div className='col-lg-4 col-md-6 mb-4'>
                      <div className='d-flex align-items-center gap-2'>
                          <div className='icons'>
                              <Image src={EventsNetwork03} alt=""></Image>
                          </div>
                          <div className='text'>
                              <p><span className="text-purple">Physical Event </span> <span className="d-block">Meetup, Activity & Music </span></p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>

      </div>
  )
}

export default EventPreviewNetwork