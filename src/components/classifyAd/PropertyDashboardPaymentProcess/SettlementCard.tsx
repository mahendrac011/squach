"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Button } from "react-bootstrap";


import EventsRecommended01 from '../../../../public/images/events-recommended-01.png'
import PaymentMethodModal from "./PaymentMethodModal";

const SettlementCard = () => {

    const [showSettlement, setShowSettlement] = useState(false);

    const handleSettlement = () => {
        setShowSettlement(true);
    };
    
    const handleCloseAll = () => {
        setShowSettlement(false)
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
                
            <div className="d-flex gap-2 align-items-center mt-3">
                <div className="flex-grow-1">
                    <Button className="btn btn-primary btn-grey w-100">View Invoice</Button>
                </div>
                <div className="flex-grow-1">
                    <Button className="btn btn-primary btn-green-btn w-100"  onClick={handleSettlement}>Pay Now ( ₦13,000 )</Button>
                </div>
            </div>
            
            </div>

            <PaymentMethodModal  show={showSettlement} handleClose={handleCloseAll} />

        </>
    )
}

export default SettlementCard
