import Link from 'next/link'
import React from 'react'

const EventLocation = () => {
  return (
    <div className='box-card mb-4 p-24 event-location-sec'>
        <div className="heading-head">
            <h6 className="mb-0">Event Location</h6>
        </div>
        <div className='about-text mt-3'>
            <div className='location-map'>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14716.571912243953!2d75.86775039999999!3d22.7600746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m3!3e6!4m0!4m0!5e0!3m2!1sen!2sin!4v1752494780029!5m2!1sen!2sin" width="600" height="170"></iframe>
            </div>
            <div className='location-text'>
                <ul className='d-flex align-items-end gap-2 justify-content-between list-unstyled m-0 p-0'>
                    <li> <span>Enclave Gardens Event Center</span>  3a Justice E.P. Sowah Ave, Accra, Ghana <br/> zip code : 123456</li>
                    <li>
                        <Link href="" className='btn btn-border'>Directions</Link>
                    </li>
                </ul>
            </div>
        </div>
    </div>  
  )
}

export default EventLocation