import React from 'react';
import { Button } from 'react-bootstrap';


const Verification = () => {
  return (
    <div>
<div className="sec-verify">
    <div className="container">
        <div className="inner-verify-sec text-center">
        <p className='mb-0'> We have sent you an OTP to your registered number <span className='text-purple'>*******789</span> please enter it bellow to verify that it's really yours</p>
        </div>
        <div className="verify-boxes">
  <div className="d-flex otp-container">
    <input type="text" maxLength={1} className="otp-input" placeholder='1' />
    <input type="text" maxLength={1} className="otp-input" placeholder='1' />
    <input type="text" maxLength={1} className="otp-input" placeholder='1' />
    <input type="text" maxLength={1} className="otp-input" placeholder='1' />
    <input type="text" maxLength={1} className="otp-input" placeholder='1' />
    <input type="text" maxLength={1} className="otp-input" placeholder='1' />
  </div>
    <p className="mt-3 text-center fw-medium">
    Didn't Get the OTP? 
    <a href="#" className="resend-link text-purple"> Resend OTP </a>
  </p>
        </div>
    </div>
      <div className="footer-step-form d-flex justify-content-center mt-3">
                            <Button className="btn btn-secondary">
                        Verify OTP
                            </Button>
                        </div>
</div>
    </div>
  )
}

export default Verification