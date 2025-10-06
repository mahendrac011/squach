"use client";
import Image from "next/image";
import React from 'react'
import Link from "next/link";
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';

import CloseModal from "../../../../public/images/close-modal.png";


// sec-view-cart

const ViewCartMenu = () => {

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);



    return (

        <>
            <div className="sec-view-cart ">
                <div className='container'>
                <Offcanvas show={show} onHide={handleClose} placement="bottom" >
                     <Button variant="close-btn dine-sec-view-cart-menuclose-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
                    <Offcanvas.Body>
                       <div className="card-prod-summery">
                            <ul className="list-unstyled m-0">
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Recommended</span>
                                    <span>20</span>
                                </li>
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Classic Series</span>
                                    <span>15</span>
                                </li>
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Food</span>
                                    <span>26</span>
                                </li>
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Cold Beverages</span>
                                    <span>21</span>
                                </li>
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Hot Beverages</span>
                                    <span>04</span>
                                </li>
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Ready to drink & Eat</span>
                                    <span>12</span>
                                </li>
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Christmas Specials</span>
                                    <span>04</span>
                                </li>
                            </ul>
                       </div>
                    </Offcanvas.Body>
                </Offcanvas>
                    <button className="menu-toggle" onClick={handleShow}>Menu</button>
                    <div className="view-card-box">
                        <div className='d-flex align-item-center'>
                            <div className='flex-grow-1'>
                                <p className='item-added m-0'>13 items added</p>
                            </div>
                            <div className='ms-auto'>
                                <Link href="">View Cart <i className="bi bi-chevron-right"></i></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ViewCartMenu
