"use client";
import Image from "next/image";
import EventsDetails01 from "../../../../public/images/events-details-img-01.png"
import EventsDetails02 from "../../../../public/images/events-details-img-02.png"
import EventsDetails03 from "../../../../public/images/events-details-img-03.png"

const RecentEvents = () => {
  return (
    <div className='recent-events-sec mb-4 mt-5'>
        <div className="heading-head">
            <h2>Recent Events</h2>
        </div>
        <div className='inner-recent-events'>
            <div className='box-card p-12 recent-box d-flex align-items-center gap-2 mb-3 justify-content-between flex-md-nowrap flex-wrap'>
                <div className='img-text-details d-flex align-items-center gap-2'>
                    <div className='img-box'>
                        <Image src={EventsDetails01} alt=""></Image>
                    </div>
                    <div className='text-details'>
                        <h3>International Band Music</h3>
                        <ul className='d-flex align-items-center gap-md-2 gap-1 p-0 m-0 list-unstyled flex-wrap'>
                            <li>10th June at 02:30PM</li>
                            <li> | </li>
                            <li>Ave Accra, Ghana</li>
                        </ul>
                    </div>
                </div>
                <div className='right-text-box'>
                    <ul className='p-0 m-0 d-flex align-items-center gap-md-3 gap-2'>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='d-block text-purple'><strong>567</strong></span>
                            Attendees
                        </li>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='d-block text-purple'><strong>07</strong></span>
                            Hosts
                        </li>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='d-block text-purple'><strong>Privet</strong></span>
                            Event
                        </li>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='btn-green'>Paid</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className='box-card p-12 recent-box d-flex align-items-center gap-2 mb-3 justify-content-between flex-md-nowrap flex-wrap'>
                <div className='img-text-details d-flex align-items-center gap-2'>
                    <div className='img-box'>
                        <Image src={EventsDetails02} alt=""></Image>
                    </div>
                    <div className='text-details'>
                        <h3>International Band Music</h3>
                        <ul className='d-flex align-items-center gap-md-2 gap-1 p-0 m-0 list-unstyled flex-wrap'>
                            <li>10th June at 02:30PM</li>
                            <li> | </li>
                            <li>Ave Accra, Ghana</li>
                        </ul>
                    </div>
                </div>
                <div className='right-text-box'>
                    <ul className='p-0 m-0 d-flex align-items-center gap-md-3 gap-2'>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='d-block text-purple'><strong>567</strong></span>
                            Attendees
                        </li>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='d-block text-purple'><strong>07</strong></span>
                            Hosts
                        </li>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='d-block text-purple'><strong>Privet</strong></span>
                            Event
                        </li>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='btn-purple'>Free</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className='box-card p-12 recent-box d-flex align-items-center gap-2 mb-3 justify-content-between flex-md-nowrap flex-wrap'>
                <div className='img-text-details d-flex align-items-center gap-2'>
                    <div className='img-box'>
                        <Image src={EventsDetails03} alt=""></Image>
                    </div>
                    <div className='text-details'>
                        <h3>International Band Music</h3>
                        <ul className='d-flex align-items-center gap-md-2 gap-1 p-0 m-0 list-unstyled flex-wrap'>
                            <li>10th June at 02:30PM</li>
                            <li> | </li>
                            <li>Ave Accra, Ghana</li>
                        </ul>
                    </div>
                </div>
                <div className='right-text-box'>
                    <ul className='p-0 m-0 d-flex align-items-center gap-md-3 gap-2'>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='d-block text-purple'><strong>567</strong></span>
                            Attendees
                        </li>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='d-block text-purple'><strong>07</strong></span>
                            Hosts
                        </li>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='d-block text-purple'><strong>Privet</strong></span>
                            Event
                        </li>
                        <li className='d-flex align-items-center gap-1'>
                            <span className='btn-purple'>Free</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
  )
}

export default RecentEvents