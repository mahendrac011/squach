"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Button } from "react-bootstrap";
import Link from "next/link";
import TenantRescheduleAVisitModal from "./TenantRescheduleAVisitModal";

const SettlementCard = () => {
    
        const [showSuccess, setShowSuccess] = useState(false);
    
        const handleConfirm = () => {
            setShowSuccess(true);
        };
    
        const handleSuccessClose = () => setShowSuccess(false);
    
    
    

    return (
        <>
        <div className="cardSettlementInitiated mt-0">
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2 mb-3">
                <h2 className="mb-0">Settlement Initiated !</h2>
            </div>
            <div className="alert alert-success">Settlement Request Rejected by Tenant</div>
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

            <div className="mb-0">
                <h6 className="f-16">Message</h6>
                <p>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
            </div>

       </div>

       <div className="cardSettlementInitiated mt-3">
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2 mb-3">
                <h2 className="mb-0">Settlement Initiated !</h2>
            </div>
            
            <div className="d-flex mb-12">
                <div className="me-auto">
                    <h6 className="req-head mb-1">Visit Details</h6>
                    <p className="date-req-head">15-06-2025 @ 11:00 AM</p>
                </div>
                <div className="ms-auto"></div>
            </div>

            <div className="d-flex align-items-center mb-12">
                <div className="me-auto">
                    <h6 className="date-head">Viewing Schedule</h6>
                </div>
                <div className="ms-auto">
                    <h6 className="date-lead">15-06-2025 @ 02:00 PM</h6>
                </div>
            </div>

            <div className="mb-0">
                <h6 className="f-16">Message</h6>
                <p>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
            </div>

            <div className="d-flex gap-2 align-items-center mt-3">
                <div className="flex-grow-1">
                    <Button className="btn btn-primary btn-grey w-100" onClick={handleConfirm}>Confirm Visit</Button>
                </div>
                <div className="flex-grow-1">
                    <Button className="btn btn-primary w-100">Change Timing</Button>
                </div>
            </div>

       </div>


       

        <TenantRescheduleAVisitModal show={showSuccess} onClose={handleSuccessClose} />

        </>
    )
}

export default SettlementCard
