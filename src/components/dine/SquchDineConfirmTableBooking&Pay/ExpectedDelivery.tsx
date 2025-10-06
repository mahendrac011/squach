import Link from 'next/link'
import React, { useState } from 'react'
import SquchmartConfirmDeliveryTime from './SquchmartConfirmDeliveryTime'
import AddRecipientInformation from './AddRecipientInformation';

const ExpectedDelivery = () => {
    const [showDeliveryTime, setShowDeliveryTime] = useState(false);
    const [showAddRecipient, setShowAddRecipient] = useState(false);
  return (
    <div>
        <div className='expected-delivery-box bg-white rounded-radius p-3 mt-3 mb-3'>
            
            <label className='checkBox d-flex gap-2 align-items-center mt-0 mb-3'>
                <input type="checkbox" id="custom-checkbox" className="form-check-input m-0 cursor-pointer"  />
                <h5 className='matter-title m-0 cursor-pointer' onClick={() => setShowAddRecipient(true)}>Booking for someone else</h5>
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
            
        </div>
        {/* <SquchmartConfirmDeliveryTime show={showDeliveryTime} handleClose={() => setShowDeliveryTime(false)} /> */}
            <AddRecipientInformation show={showAddRecipient} handleClose={() => setShowAddRecipient(false)} />
    </div>
  )
}

export default ExpectedDelivery