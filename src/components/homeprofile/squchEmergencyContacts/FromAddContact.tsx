import React from 'react'
import '../../../app/flags.css';
import LanguageSwitcher from '@/app/LanguageSwitcher'
import { Form } from 'react-bootstrap'

const FromAddContact = () => {
  return (
    <div>
         <div className="contact-form-sec p-0">
    <div className="inner-tabs-booking-box">
                      <div className="container">
                        <div className='row'>
                          <div className='col-md-4'>
                            <div className="form-group mb-4">
                              <Form.Label >Name</Form.Label>
                              <Form.Control type="text" placeholder='Enter Your Name'  />
                            </div>
                          </div>
                            <div className='col-md-4'>
                                                   <div className="flag-box form-group mb-24">
                                                     <Form.Label className='fw-mediam'>Contact Number</Form.Label>
                                                     <div className="d-flex border-outer">
                                                       <LanguageSwitcher />
                                                       <div className="flex-grow-1">
                                                         <Form.Control type="text" aria-describedby="" placeholder='1234567890' className='bg-transparent' />
                                                       </div>
                                                     </div>
                                                   </div>
                                                 </div>
                          <div className='col-md-4'>
                            <div className="form-group mb-4">
                              <Form.Label >Relation</Form.Label>
                              <Form.Control type="text" placeholder='Enter Your Relation'  />
                            </div>
                          </div>
                          </div></div>
                          </div>
         </div>

    </div>
  )
}

export default FromAddContact