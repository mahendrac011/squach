"use client";
import React from 'react'
import Image from 'next/image';
import OrderMatterImg from "../../../../public/images/order-matterimg1.png";
import CheckCause from "../../../../public/images/check-cause.svg";
import PlusCause from "../../../../public/images/check-plus.svg";


const OrderMatter = () => {
    return (
        <div className="sec-ordermatter my-4">
            <div className="cardwhite cardshadow ">
                <div className="order-matter-block">
                    <Image src={OrderMatterImg} alt='' />
                    <div className="head-block">
                        <h2 className='head-24 mb-0'>Make Your Order Matter</h2>
                        <p>We Donate 5% of our profits to a charity you choose. Select a cause bellow to learn more.</p>
                    </div>
                    <ul className='causes-info p-0 mb-0'>
                        <li className='cause-card mb-2'>
                            <Image src={CheckCause} alt='' />
                            <div className="card-text">
                                <p className='mb-0'>Ghana Food Movement</p>
                                <p>Supporting sustainable food systems and reducing hunger across Ghana.</p>
                            </div>

                        </li>
                        <li className='cause-card mb-2'>
                            <Image src={PlusCause} alt='' />
                            <div className="card-text">
                                <p className='mb-0'>Dream Big Ghana</p>
                                <p>Empowering communities through education, sports, and sanitation programs.</p>
                            </div>
                        </li>
                        <li className='cause-card mb-0'>
                            <Image src={PlusCause} alt='' />
                            <div className="card-text">
                                <p className='mb-0'>Health Access Network</p>
                                <p>Providing essential healthcare services to underserved rural areas.</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default OrderMatter