"use client";
import Image from "next/image";
import React from 'react'
import Link from "next/link";
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';


// sec-view-cart

const ViewCartMenu = () => {

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);



    return (

        <>
            <div className="sec-view-cart">
                <div className='container'>
                <Offcanvas show={show} onHide={handleClose} placement="bottom" >
                    <Offcanvas.Body>
                       <div className="card-prod-summery">
                            <ul className="list-unstyled m-0">
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Recommended</span>
                                    <span>20</span>
                                </li>
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>tomato</span>
                                    <span>05</span>
                                </li>
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Potato</span>
                                    <span>02</span>
                                </li>
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Onion</span>
                                    <span>03</span>
                                </li>
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Orange</span>
                                    <span>10</span>
                                </li>
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Guava</span>
                                    <span>12</span>
                                </li>
                                <li className="d-flex align-item-center justify-content-between">
                                    <span>Green Peas</span>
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
