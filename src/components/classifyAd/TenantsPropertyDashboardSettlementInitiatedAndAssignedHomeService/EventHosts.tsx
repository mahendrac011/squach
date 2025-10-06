"use client";
import Image from "next/image";
import EventHost01 from '../../../../public/images/user-01.png'
import Link from "next/link";
import { Button } from "react-bootstrap";
import TenantsMaintenanceRequestModal from "./TenantsMaintenanceRequestModal";
import { useState } from "react";
import TenantInitiateSettlementModal from "./TenantInitiateSettlementModal";

const EventHosts = () => {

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
    <div className='event-hosts-sec mt-0 tenants-details-box-sec'>
        <div className='box-card mb-4 p-16'> 
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2">
                <h2 className="mb-0">Owner Details Page</h2>
                <Link href="" className="text-purple text-decoration-none"><strong>View Profile</strong></Link>
            </div>
            <div className='event-hosts-details mt-3'>
                <div className="event-host-box d-flex align-items-center justify-content-between gap-2 flex-md-nowrap flex-wrap">
                    <div className='left-img-box d-flex align-items-center gap-2 w-100'>
                        <div className='img'>
                            <Image src={EventHost01} alt="" ></Image>
                        </div>
                        <div className='text'>
                            <h6>Michael Nkosi</h6>
                            <p>Lagos, Nigeria</p>
                        </div>
                    </div>
                    <div className="right-text-box txet-end d-flex align-items-center justify-content-md-end justify-content-between gap-2 w-md-auto w-100">
                       <Link href="" className="btn-massage-box">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 4C0 1.79086 1.79086 0 4 0H20C22.2091 0 24 1.79086 24 4V20C24 22.2091 22.2091 24 20 24H4C1.79086 24 0 22.2091 0 20V4Z" fill="#652669"/><path d="M9.66732 16.6673H9.33398C6.66732 16.6673 5.33398 16.0007 5.33398 12.6673V9.33398C5.33398 6.66732 6.66732 5.33398 9.33398 5.33398L14.6673 5.33398C17.334 5.33398 18.6673 6.66732 18.6673 9.33398V12.6673C18.6673 15.334 17.334 16.6673 14.6673 16.6673H14.334C14.1273 16.6673 13.9273 16.7673 13.8007 16.934L12.8007 18.2673C12.3607 18.854 11.6407 18.854 11.2007 18.2673L10.2007 16.934C10.094 16.7873 9.84732 16.6673 9.66732 16.6673Z" stroke="white" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.66602 9.33398L15.3327 9.33398" stroke="white" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.66602 12.666H12.666" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                       </Link>
                    </div>
                </div>
            </div>

            <div className="d-flex gap-2 align-items-center mt-3">
                <div className="flex-grow-1">
                   <Button className="btn btn-primary btn-grey w-100" onClick={handleConfirm}>Maintenance Request</Button>
                </div>
                <div className="flex-grow-1">
                    <Button className="btn btn-primary light-btn w-100" onClick={handleVisitAccept}>Initiate Settlement</Button>
                </div>
            </div>
        </div>

        <TenantsMaintenanceRequestModal show={showSuccess} onClose={handleSuccessClose} />
        <TenantInitiateSettlementModal show={showVisitAccept} onClose={handleVisitAcceptClose} />
    </div>
  )
}

export default EventHosts