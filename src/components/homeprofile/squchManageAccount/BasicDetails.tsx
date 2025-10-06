import Image from 'next/image'
import Link from "next/link";
import React from 'react'
import { Button, Form } from 'react-bootstrap'
import LanguageSwitcher from '@/app/LanguageSwitcher'
import LanguageSwitcherCountryName from '@/app/LanguageSwitcherCountryName'
import ProfileDp from "../../../../public/images/profile-dp.png";
import AddProfile from "../../../../public/images/add-profile-icon.png";

const BasicDetails = () => {
  return (
    <div>
          <div className="card-box tabs-booking">
                    <div className="inner-tabs-booking-box">
                      <div className="profile-wrapper text-center">
                        <Link href=""  className=" profile-class mb-4">
                          <Image src={ProfileDp} alt="profile dp" className="dp" />
                          <Image src={AddProfile} alt="" className="add-icon" />
                        </Link>
                      </div>
                      <div className='row'>
                        <div className='col-md-4'>
                          <div className="form-group mb-4">
                            <Form.Label >Full Name</Form.Label>
                            <Form.Control type="text" placeholder='name' value="Robin" readOnly />
                          </div>
                        </div>
                        <div className='col-md-4'>
                          <div className="form-group mb-4">
                            <Form.Label >Email Address</Form.Label>
                            <Form.Control type="text" placeholder='name' value="Robin@gmail.com" readOnly />
                          </div>
                        </div>
                        <div className='col-md-4'>
                          <div className="form-group mb-24">
                            <Form.Label>Gender</Form.Label>
                            <Form.Select aria-label="Default select example" className='bg-transparent' disabled>
                              <option>Male</option>
                              <option value="1">Female</option>
                              <option value="2">Other</option>
                            </Form.Select>
                          </div>
                        </div>
                        <div className='col-md-4'>
                          <div className="flag-box form-group mb-24">
                            <Form.Label className='fw-mediam'>Contact Number</Form.Label>
                            <div className="d-flex border-outer">
                              <LanguageSwitcher />
                              <div className="flex-grow-1">
                                <Form.Control type="text" aria-describedby="" placeholder='1234567890' className='bg-transparent' disabled />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className='col-md-4'>
                          <div className="form-group mb-24">
                            <div className='position-relative location-lung-box'>
                              <div className="form-group mb-24">
                                <Form.Label>Country</Form.Label>
                                <LanguageSwitcherCountryName paramKey="lang1" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className='col-md-4'>
                          <div className="form-group mb-24">
                            <Form.Label>City</Form.Label>
                            <Form.Select aria-label="Default select example" className='bg-transparent' disabled>
                              <option>Kumasi</option>
                              <option value="1">Kumasi</option>
                              <option value="2">Kumasi</option>
                            </Form.Select>
                          </div>
                        </div>
                        <div className='col-md-4'>
                          <div className="form-group mb-24">
                            <Form.Label>Language Known</Form.Label>
                            <Form.Select aria-label="Default select example" className='bg-transparent' disabled>
                              <option>English</option>
                              <option value="1">English</option>
                              <option value="2">English</option>
                            </Form.Select>
                          </div>
                        </div>

                      </div>
                    </div>
                    <div className="footer-step-form d-flex justify-content-end mt-3">
                      <Button className="btn btn-secondary">
                        Save Preference
                      </Button>
                    </div>
                  </div>
    </div>
  )
}

export default BasicDetails