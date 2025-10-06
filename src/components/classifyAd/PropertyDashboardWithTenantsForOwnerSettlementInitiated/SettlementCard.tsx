"use client";
import React from "react";
import Image from "next/image";
import { Button } from "react-bootstrap";

const SettlementCard = () => {
    return (
        <div className="cardSettlementInitiated">
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2 mb-3">
                <h2 className="mb-0">Settlement Initiated !</h2>
            </div>
            <div className="alert alert-danger">Settlement Request Rejected by Tenant</div>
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

            <div className="d-flex gap-2 align-items-center">
                <div className="flex-grow-1">
                   <Button className="btn btn-primary btn-grey w-100">Report Tenant</Button>
                </div>
                <div className="flex-grow-1">
                    <Button className="btn btn-primary btn-grey w-100">Edit Settlement</Button>
                </div>
            </div>


        </div>
    )
}

export default SettlementCard
