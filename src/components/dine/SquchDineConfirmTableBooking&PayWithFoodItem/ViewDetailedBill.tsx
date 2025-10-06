"use client";
import Link from 'next/link'
import React, { useState } from 'react'
import SquchDineBookingSummaryModal from './SquchDineBookingSummaryModal';
const ViewDetailedBill = () => {

    const [showDeliveryTime, setShowDeliveryTime] = useState(false);
    const [ShowSquchDineBookingSummaryModal, setShowSquchDineBookingSummaryModal] = useState(false);
    return (
        <div className='sec-billingbox dine-View-details-Bill mb-3'>
            <div className='cardwhite cardshadow'>
                <div className='card-billing p-0'>                    
                       <div className='review-card-addess'>
                            <div className='row align-items-center'>
                                <div className='col-5 mt-0'>
                                    <div className='filed-wedge-box'>
                                        <p className='mb-2'>Total Amount</p>
                                        <h3 className='ttl-wedge m-0'>₵60.00</h3>
                                    </div>
                                </div>
                                <div className='col-7 col-md-7 mt-0'>
                                    <div className='filed-wedge-box'>
                                        <h3 className='ttl-wedge text-pink d-flex justify-content-end cursor-pointer' onClick={() => setShowSquchDineBookingSummaryModal(true)}>View Detailed Bill</h3>
                                    </div>
                                </div>                          
                            </div>
                        </div>
                        <div className='button-box d-flex justify-content-end mt-3'>
                            <button className="btn btn-primary  w-100 mt-0"><span className="d-block textup">Confirm & Pay</span></button>
                        </div>
                </div>
               

            </div>
            <SquchDineBookingSummaryModal show={ShowSquchDineBookingSummaryModal} handleClose={() => setShowSquchDineBookingSummaryModal(false)} />
        </div>
    )
}

export default ViewDetailedBill
