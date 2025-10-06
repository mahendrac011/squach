"use client";
import Link from "next/link";
import React from 'react'
import { Form } from 'react-bootstrap'

const CollectionSettings = () => {
  return (
     <div className='collection-setting-sec mt-0'>
        <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2">
            <h2 className="mb-0">Collection Settings</h2>
        </div>
        <div className='collection-setting-details mt-3'>
            <div className='whatsapp-updates callection-switch-box bg-light-pink mb-3'>
                 <div className='d-flex align-items-center '>
                    <div className='flex-grow-1 ps-0'>
                        <span>Rent Collection Notification</span>
                    </div>
                    <div className='swithc-toggle ms-auto'>
                        <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                        </div>
                    </div>
                </div>
            </div>
            <div className='whatsapp-updates callection-switch-box bg-light-yellow mb-3'>
                 <div className='d-flex align-items-center '>
                    <div className='flex-grow-1 ps-0'>
                        <span>Maintenance Request Notification</span>
                    </div>
                    <div className='swithc-toggle ms-auto'>
                        <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                        </div>
                    </div>
                </div>
            </div>
            <div className='whatsapp-updates callection-switch-box bg-purple-yellow mb-3'>
                 <div className='d-flex align-items-center'>
                    <div className='flex-grow-1 ps-0'>
                        <span>Rent Increment In Specific Duration</span>
                    </div>
                    <div className='swithc-toggle ms-auto'>
                        <div className="form-check form-switch">
                            <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    </div>
  )
}

export default CollectionSettings