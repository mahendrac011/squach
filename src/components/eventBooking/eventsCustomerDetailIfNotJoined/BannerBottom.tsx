"use client";
import Image from "next/image";
import React from 'react'
import FillingUpBox from '../../../../public/images/filling-up-box.png'
import TicketQrCode from '../../../../public/images/ticket-qr-code.png'
import Link from "next/link";

const BannerBottom = () => {
  return (
    <div className="top-fixed-box px-40 bottom-arrow-bar-code">
        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
            <div className="logo-box">
                <Image src={FillingUpBox} alt=""></Image> 
            </div>
            <ul className="listing-btn d-flex align-items-center gap-2 list-unstyled p-0 m-0 position-relative">
                <li>
                    <span className="purple-txet-btn">Recurring</span>
                </li>
                <li>
                    <span className="green-txet-btn">#Music Festival</span>
                </li>
                <li>
                    <Link href="" className="bar-box-box">
                        <Image src={TicketQrCode} alt=""></Image>
                    </Link>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default BannerBottom