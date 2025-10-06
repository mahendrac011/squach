import Image from 'next/image';
import React from 'react'
import { Button, Form} from 'react-bootstrap';
import Signature from "../../../../public/images/signature-squch.png";
import IdProof from "../../../../public/images/id-card-squch.jpg";

const DocumentsTab = () => {
      const uploadedIDUrl = IdProof;
  const uploadedSignatureUrl = Signature;
  return (
    <div>

           <div className="card-box tabs-booking">
                    <div className="inner-tabs-booking-box">
                      <div className="container">
                        <div className='row'>
                          <div className='col-md-6'>
                            <div className="form-group mb-4">
                              <Form.Label >Id Number</Form.Label>
                              <Form.Control type="text" placeholder='name' value="125546795654h" className='bg-transparent' disabled />
                            </div>
                          </div>

                          <div className='col-md-6'>
                            <div className="form-group mb-24">
                              <Form.Label>Date of Birth</Form.Label>
                              <Form.Control type="date" placeholder='23 / 12 / 1965' value="23 / 12 / 1965" className='bg-transparent' disabled />
                            </div>
                          </div>

                          <div className="col-md-6">
                            <div className="form-group mb-24 h-100">
                              <Form.Label>Upload ID Proof</Form.Label>
                              <div
                                className="border-upload text-center d-flex align-items-center justify-content-center rounded-3 overflow-hidden position-relative"
                                style={{
                                  height: '250px',
                                  width: '100%',
                                  aspectRatio: '3 / 1',
                                  border: '1px solid #e0e0e0',
                                  backgroundColor: '#fff',
                                }}
                              >
                                <Image
                                  src={uploadedIDUrl}
                                  alt="ID Proof"
                                  fill
                                  style={{ objectFit: "cover" }}
                                />
                              </div>
                            </div>
                          </div>

                          <div className="col-md-6">
                            <div className="form-group mb-24 h-100">
                              <Form.Label>Upload E-Signature</Form.Label>
                              <div
                                className="border-upload text-center d-flex align-items-center justify-content-center rounded-3 overflow-hidden position-relative"
                                style={{
                                  height: '250px',
                                  width: '100%',
                                  aspectRatio: '3 / 1',
                                  border: '1px solid #e0e0e0',
                                  backgroundColor: '#fff',
                                }}
                              >
                                <Image
                                  src={uploadedSignatureUrl}
                                  alt="ID Proof"
                                  fill
                                  style={{ objectFit: "cover" }}
                                />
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
                    </div>
                  </div>
    </div>
  )
}

export default DocumentsTab