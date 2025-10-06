"use client";
import React from 'react';
import Image from "next/image";
import Link from 'next/link';
import QrTicket from "../../../../public/images/ticket-qr-code.png";
import LogoAfri from "../../../../public/images/afrikonekta.png";
import Star from "../../../../public/images/star.png";
import ShareBtn from "../../../../public/images/share-btn.svg";


const BusTicket = () => {
  return (
    <>
    <div className='bus-ticketSec'>
        <div className='ticket-top'>
            <div className='d-flex align-items-center justify-content-between ticket-border'>
<div className="col-6 ">
    <div className="transport-name mb-3">
<h3 className='h3'>Kumasi</h3>
<p>Metro Mass Transport Station</p>
    </div>
    <div className="timings">
        <p className='fw-bolder'>16:00</p>
        <p className='mb-3'>Friday, 27 Dec</p>
    </div>

</div>
<div className="col-6 text-end">
<div className="transport-name mb-3">
<h3 className='h3'>Tamale</h3>
<p>Metro Mass Transport Station</p>
</div>
<div className="timings">
        <p className='fw-bolder'>19:30</p>
        <p className='mb-3'>Friday, 27 Dec</p>
    </div>
</div>
<p></p>
            </div>
        </div>
        <div className="ticket-bottom">
            <div className="row">
                <div className="col-md-4 col-6">
                    <Image src={QrTicket} alt="qr-code " className='qr-code' />
                </div>
                <div className="col-md-4 col-6">
                    <div className="top-text">
                        <h2>5</h2>
                        <p className='mb-1'>Tickets</p>
                        <span>Seat No . A1, A2, A3, A4, A5</span>
                    </div>
                    <div className="bottom-text mt-3">
                        <Image src={LogoAfri} alt="Logo" />
                        <p className='d-flex align-items-center mb-0 mt-1'>
                            <Image src={Star} alt="Star"/>
                            4.5 (25K ratings)</p>
                    </div>
                </div>
                <div className="col-md-4 mt-4 mt-md-0">
                    <div className="share-ticket-link">
                        <Link href="/" className='d-flex align-items-center '>

                            <Image src={ShareBtn} alt=""/>
                            Share Ticket
                        </Link>

                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default BusTicket