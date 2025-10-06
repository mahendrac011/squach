import Link from 'next/link'
import React, { useState } from 'react'
import SquchmartConfirmDeliveryTime from './SquchmartConfirmDeliveryTime'
import AddRecipientInformation from './AddRecipientInformation';

const ExpectedDelivery = () => {
    const [showDeliveryTime, setShowDeliveryTime] = useState(false);
    const [showAddRecipient, setShowAddRecipient] = useState(false);
  return (
    <div>
        <div className='expected-delivery-box bg-white rounded-radius p-3 mt-3'>
            <div className='heading-box d-flex align-items-center justify-content-between border-btm mb-2'>
                {/* <div className='d-flex align-items-center justify-content-between align-items-center w-100' href="javascript:void(0)" onClick={() => setShowDeliveryTime(true)}> */}
                <div className='d-flex align-items-center justify-content-between align-items-center w-100' href="javascript:void(0)" >
                <h4 className='matter-title d-flex m-0 pb-3 gap-2'><span className='d-flex'>
                <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.4727 6.6665V10.8332" stroke="#E8B6F1" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M10.4727 18.3333C6.4477 18.3333 3.18103 15.0667 3.18103 11.0417C3.18103 7.01667 6.4477 3.75 10.4727 3.75C14.4977 3.75 17.7644 7.01667 17.7644 11.0417" stroke="#454545" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M7.97266 1.6665H12.9727" stroke="#E8B6F1" stroke-width="1.25" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12.8894 15.4165V14.4498C12.8894 13.2581 13.7394 12.7665 14.7727 13.3665L15.6061 13.8498L16.4394 14.3331C17.4727 14.9331 17.4727 15.9081 16.4394 16.5081L15.6061 16.9915L14.7727 17.4748C13.7394 18.0748 12.8894 17.5831 12.8894 16.3915V15.4165Z" stroke="#E8B6F1" stroke-width="1.25" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                </span><strong> Expected Delivery in  </strong></h4>
                <h4 className='matter-title m-0 pb-3 '>30 min</h4>
                </div>
            </div>
            <label className='checkBox d-flex gap-2 align-items-center mt-3 mb-3'>
                <input type="checkbox" id="custom-checkbox" className="form-check-input m-0"  />
                <h5 className='matter-title m-0' onClick={() => setShowAddRecipient(true)}>Ordering For Someone Else</h5>
            </label>
            
            <div className="contact-box d-flex justify-content-between align-items-center mb-0">
                <div>
                    <h4 className="mb-1 purple-dark fs-16">Mufasa</h4>
                    <ul className='list-unstyled  d-flex gap-3 m-0'>
                        <li>
                            <Link href="tel:012456789">012456789</Link>
                        </li>
                         <li>
                            <Link href="mailto:Mufasa@gmail.com">Mufasa@gmail.com</Link>
                        </li>
                    </ul>
                </div>
                <a className="edit-link" href="#">Edit</a>
            </div>
            <div className='button-box d-flex justify-content-end mt-3'>
                <button className="btn btn-primary  w-100 mt-0"><span className="d-block textup">Proceed to Pay (₵ 1800)</span></button>
            </div>
        </div>
        {/* <SquchmartConfirmDeliveryTime show={showDeliveryTime} handleClose={() => setShowDeliveryTime(false)} /> */}
            <AddRecipientInformation show={showAddRecipient} handleClose={() => setShowAddRecipient(false)} />
    </div>
  )
}

export default ExpectedDelivery