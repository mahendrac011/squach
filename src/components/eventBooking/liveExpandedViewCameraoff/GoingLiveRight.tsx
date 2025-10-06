"use client";
import Image from "next/image";
import Link from 'next/link'
import React, { useState } from 'react'
import { Accordion, Button, Form } from 'react-bootstrap'
import UpcomingImg from "../../../../public/images/events-upcoming-img.png"
import EventsLogoSocial from "../../../../public/images/events-logo-social.png"
import EndingLiveConfirmationModal from "./EndingLiveConfirmationModal";

const GoingLiveRight = () => {
    const [showConfirmation, setShowConfirmation] = useState(false);
    
    const handleConfirmation = () => {
        setShowConfirmation(true);
    };
    
    const handleCloseAll = () => {
        setShowConfirmation(false);
    };

  return (
    <div className='going-live-sec'>

        <div className="box-card gallery-box p-24 mb-4">
            <div className=''>
                <div className="card-box-items new-cardbox-item">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg} alt=""></Image> 
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="logo-box">
                                <Image src={EventsLogoSocial} alt=""></Image> 
                            </div>
                        </div>
                        <div className="txet-box-bottom position-relative p-0">
                            <div className="tp-heading-img-top mb-2 pt-2">
                                <h3>Unity Social Network</h3>
                                <h4>By <strong>John Doe</strong></h4>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className='bottom-going box-card p-24 mb-md-0 mb-4'>
            <Accordion >
                <Accordion.Item eventKey="1">
                    <Accordion.Header> 
                        <div className='btn-select-box d-flex align-items-center justify-content-between gap-2'> 
                            <div className='left-text'> Sharing with Public <span>Sharing with everyone in community</span></div>
                            <div className='icons'><svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.9118 8.66305L10.6618 14.9131C10.5747 15.0005 10.4712 15.0698 10.3572 15.1171C10.2433 15.1644 10.1211 15.1888 9.99772 15.1888C9.87433 15.1888 9.75216 15.1644 9.6382 15.1171C9.52425 15.0698 9.42075 15.0005 9.33366 14.9131L3.08366 8.66305C2.90754 8.48693 2.80859 8.24806 2.80859 7.99899C2.80859 7.74992 2.90754 7.51105 3.08366 7.33493C3.25978 7.15881 3.49865 7.05986 3.74772 7.05986C3.99679 7.05986 4.23566 7.15881 4.41178 7.33493L9.9985 12.9216L15.5852 7.33415C15.7613 7.15803 16.0002 7.05908 16.2493 7.05908C16.4984 7.05908 16.7372 7.15803 16.9133 7.33415C17.0895 7.51027 17.1884 7.74914 17.1884 7.99821C17.1884 8.24728 17.0895 8.48615 16.9133 8.66227L16.9118 8.66305Z" fill="#4F4F4F"/></svg></div>
                        </div>
                    </Accordion.Header>
                    <Accordion.Body>
                        <div className='btn-select-box d-flex align-items-center justify-content-between gap-2'> 
                            <div className='left-text'> Sharing with Public <span>Sharing with everyone in community</span></div>
                        </div>
                        <div className='btn-select-box d-flex align-items-center justify-content-between gap-2'> 
                            <div className='left-text'> Sharing with Public <span>Sharing with everyone in community</span></div>
                        </div>
                    </Accordion.Body>
                </Accordion.Item>
            </Accordion>
            <Button type="button" className='btn btn-primary w-100 ' onClick={handleConfirmation}>Stop Live</Button>
        </div>

        <EndingLiveConfirmationModal show={showConfirmation} handleClose={handleCloseAll} />

    </div>
  )
}

export default GoingLiveRight