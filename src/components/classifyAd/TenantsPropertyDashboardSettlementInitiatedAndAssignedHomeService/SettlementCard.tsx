"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Button } from "react-bootstrap";
import Link from "next/link";
import TenantRescheduleAVisitModal from "./TenantRescheduleAVisitModal";
import TenantRescheduleAVisitAcceptModal from "./TenantRescheduleAVisitAcceptModal";

const SettlementCard = () => {
    
        const [showSuccess, setShowSuccess] = useState(false);
        const [showVisitAccept, setShowVisitAccept] = useState(false);
    
        const handleConfirm = () => {
            setShowSuccess(true);
        }; 
         const handleVisitAccept = () => {
            setShowVisitAccept(true);
        };
    
        const handleSuccessClose = () => setShowSuccess(false);
         const handleVisitAcceptClose = () => setShowVisitAccept(false);
    

        

    return (
        <>
        <div className="cardSettlementInitiated mt-0">
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2 mb-3">
                <h2 className="mb-0">Settlement Initiated !</h2>
            </div>
            
            <div className="d-flex mb-12">
                <div className="me-auto">
                    <h6 className="req-head mb-1">Requested by <span className="widght">Owner</span></h6>
                    <p className="date-req-head">15-06-2025 @ 11:00 AM</p>
                </div>
                <div className="ms-auto"></div>
            </div>

            <div className="d-flex align-items-center mb-12">
                <div className="me-auto">
                    <h6 className="date-head">Date of Reliving</h6>
                </div>
                <div className="ms-auto">
                    <h6 className="date-lead">20-06-2025 </h6>
                </div>
            </div>

            <div className="mb-12">
                <h6 className="f-16">Message</h6>
                <p>I'm still in the process of finding a new place, and the notice period is too short for me to move out or make this payment right now. I’ll need a bit more time to arrange everything.</p>
            </div>

             <ul className='btn-box d-flex align-items-center gap-2 list-unstyled p-0 m-0'>
                <li className='w-100'>
                    <Button type="button" className='btn btn-primary justify-content-center btn-red d-flex align-items-center gap-2 w-100' onClick={handleConfirm}>
                        <svg width="7" height="7" viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.671875 6.32921L6.32921 0.671875M6.32921 6.32921L0.671875 0.671875" stroke="white" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        <span>Reject</span>
                    </Button>
                </li>
                <li className='w-100'>
                    <Button type="submit" className='btn btn-primary justify-content-center green-btn-btn d-flex align-items-center gap-2 w-100' onClick={handleVisitAccept}>
                        <svg width="12" height="9" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.334 1.16797L4.66732 7.83464L1.33398 4.5013" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        <span>Accept</span>
                    </Button>
                </li>
            </ul>

       </div>

       

        <TenantRescheduleAVisitModal show={showSuccess} onClose={handleSuccessClose} />
        <TenantRescheduleAVisitAcceptModal show={showVisitAccept} onClose={handleVisitAcceptClose} />

        </>
    )
}

export default SettlementCard
