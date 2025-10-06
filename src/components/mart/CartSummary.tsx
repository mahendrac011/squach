"use client";
import Image from "next/image";
import Link from "next/link";
import React from 'react'

import ImageSummery from "../../../public/images/summery-img.png"
import ImageOffer from "../../../public/images/offer.png"



const CartSummary = () => {
    return (
        <div className="sec-cart-summary">
            <div className="container">
                <div className="card cart-summary">
                    <div className="cart-summary-top">
                        <div className="d-flex align-items-center">
                            <div className="cart-icon">
                            <Image src={ImageOffer} alt="" />
                            </div>
                            <div className="cart-info">
                                <p className="m-0">Cheers! <strong>FREE DELIVERY</strong> unlocked!</p>
                            </div>
                        </div>
                    </div>
                    <div className="cart-summary-lower">
                        <div className="d-flex align-items-center">
                            <div className="summary-figimg">
                                <Image src={ImageSummery} alt="" />
                                <Image src={ImageSummery} alt="" />
                                <Image src={ImageSummery} alt="" />
                            </div>
                            <div className="flex-grow-1">
                                <div className="d-flex align-items-center">
                                    <ul className="d-flex align-items-center list-unstyled m-0 summary-items">
                                        <li>27 Items</li>
                                        <li>452</li>
                                    </ul>
                                    <span className="arrowup"><i className="bi bi-chevron-up"></i></span>
                                </div>
                                <p className="save-text m-0">₵452 save, more coming up!</p>
                            </div>
                            <a href="#" className="btn btn-primary">Go to Cart</a>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default CartSummary
