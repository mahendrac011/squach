"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Button } from "react-bootstrap";


import EventsRecommended01 from '../../../../public/images/events-recommended-01.png'
import TenantPayableInvoiceDetailsModal from "./TenantPayableInvoiceDetailsModal";

const SettlementCard = () => {

        const [showInitiate, setShowInitiate] = useState(false);
    
        const handleInitiate = () => {
            setShowInitiate(true);
        };
        
        const handleCloseAll = () => {
            setShowInitiate(false);
        };


    return (
        <>


            <div className="cardSettlementInitiated mt-4">
                <div className="d-flex align-items-center mb-12">
                    <div className="me-auto">
                        <h6 className="mb-1">Invoice Rejected</h6>
                        <p>20-06-2025 @ 10:00 am</p>
                    </div>
                    <div className="ms-auto">
                        <span className="status-payment text-success fw-medium">Approved</span>
                    </div>
                </div>

                <div className="mb-12">
                    <h6 className="f-16">Message</h6>
                    <p>Hi, I’ve reviewed the invoice but I have some concerns regarding the charges. Can we please discuss or revise the items before I proceed with payment?</p>
                </div>

                <div className="card-payment-success mt-3">
                <div className="d-flex">
                    <div className="img-payment">
                        <Image src={EventsRecommended01} alt="" />
                    </div>
                    <div className="flex-grow-1">
                        <h6>Settlement Amount</h6>
                        <p>20-06-2025 @ 05:40 pm</p>
                    </div>
                    <div className="ml-auto">
                        <h6>₦2,000</h6>
                        <p className="text-success fw-medium">Paid Amount</p>
                    </div>
                </div>
            </div>

            <div className="d-flex gap-2 align-items-center mt-3">
                <div className="flex-grow-1">
                    <Button className="btn btn-primary btn-grey w-100" onClick={handleInitiate}>View Invoice</Button>
                </div>
                <div className="flex-grow-1">
                    <Button className="btn btn-primary btn-green-btn w-100">Share Reviews</Button>
                </div>
            </div>
            
            </div>

            <TenantPayableInvoiceDetailsModal show={showInitiate} handleClose={handleCloseAll}/>

        </>
    )
}

export default SettlementCard
