
import Link from 'next/link'
import Form from 'react-bootstrap/Form';
import React, { useState } from 'react'
import SquchmartConfirmError from './SquchmartConfirmError';

const DeliveryInstructions = () => {
     const [checkOutDate, setCheckOutDate] = useState(null);
        const [showConfirmError, setShowConfirmError] = useState(false);
        const [text, setText] = useState("");
    
        const handleChange = (e) => {
            if (e.target.value.length <= 200) {
                setText(e.target.value);
            }
        };
  return (
    <div>
        <div className='booking-summary-box bg-white rounded-radius mb-3'>
            <div className='delivery-instructions'>
                <Form>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                        <Form.Label>Delivery Instructions <span>(Additional)</span></Form.Label>
                        <Form.Control as="textarea" rows={3} placeholder="e.g Ring the bell on the red gate" value={text} onChange={handleChange} maxLength={200} />
                        <span className='total-text'>0/200</span>
                    </Form.Group>
                </Form>
            </div>
            <div className='note-bottom'>
                <h6>Review your order to avoid cancellations</h6>
                <p><span>NOTE:</span> Orders cannot be cancelled and are non-refundable once packed for delivery.</p>
                <Link className='text-cancelation' href="" onClick={() => setShowConfirmError(true)}>Read Cancelation Policy</Link>

                <SquchmartConfirmError show={showConfirmError} handleClose={() => setShowConfirmError(false)} />
            </div>
        </div>
    </div>
  )
}

export default DeliveryInstructions