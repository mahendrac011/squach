'use client';
import React, { useRef, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import { Form } from 'react-bootstrap';


const AddExpensesModal = ({ show, onClose }: any) => {
    
    
        const inputRef = useRef<HTMLInputElement>(null);
        const [uploadedFile, setUploadedFile] = useState<File | null>(null);
      
        const handleDrop = (e: React.DragEvent) => {
          e.preventDefault();
          const file = e.dataTransfer.files[0];
          if (file) setUploadedFile(file);
        };
      
        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const file = e.target.files?.[0];
          if (file) setUploadedFile(file);
        };
      
        const triggerUpload = () => {
          inputRef.current?.click();
        };

  return (
     <Modal
       show={show}
            onHide={onClose}
      centered
      keyboard={true}
      className="host-profile-modal w-500 common-modal-sec modal-small-box pt-4"
    >
      <Modal.Header className="border-0">
        <Button variant="close-btn" className=' border-0' onClick={onClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>
      <Modal.Body className="common-modal-body p-0 text-left">
        <div className="modal-box-from">
          <div className="modal-block-header mb-0 pb-2 border-bottom p-4">
            <h2 className="modal-title text-start text-capitalize">
              Add Expenses
            </h2>
          </div>
          <div className="form-box-modal p-4">
            <div className='from-box-buyer address-box '>
                <div className='address-sec'>
                        <div className="form-group ">
                        <Form.Label className='d-block'>Enter the details of your expenses</Form.Label>
                        <div onClick={triggerUpload}
                            onDrop={handleDrop}
                            onDragOver={(e) => e.preventDefault()}
                            className="border-upload text-center d-flex align-items-center justify-content-center"
                            style={{
                            height: '180px',
                            width: '100%',
                            aspectRatio: '3 / 1',
                            cursor: 'pointer',
                            }}
                        >
                            <div className="text-muted small">
                            <div className="fs-4">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 20.0001C5.45 20.0001 4.97933 19.8044 4.588 19.4131C4.19667 19.0217 4.00067 18.5507 4 18.0001V16.0001C4 15.7167 4.096 15.4794 4.288 15.2881C4.48 15.0967 4.71733 15.0007 5 15.0001C5.28267 14.9994 5.52033 15.0954 5.713 15.2881C5.90567 15.4807 6.00133 15.7181 6 16.0001V18.0001H18V16.0001C18 15.7167 18.096 15.4794 18.288 15.2881C18.48 15.0967 18.7173 15.0007 19 15.0001C19.2827 14.9994 19.5203 15.0954 19.713 15.2881C19.9057 15.4807 20.0013 15.7181 20 16.0001V18.0001C20 18.5501 19.8043 19.0211 19.413 19.4131C19.0217 19.8051 18.5507 20.0007 18 20.0001H6ZM11 7.85006L9.125 9.72506C8.925 9.92506 8.68767 10.0211 8.413 10.0131C8.13833 10.0051 7.90067 9.90073 7.7 9.70006C7.51667 9.50006 7.42067 9.26673 7.412 9.00006C7.40333 8.7334 7.49933 8.50006 7.7 8.30006L11.3 4.70006C11.4 4.60006 11.5083 4.5294 11.625 4.48806C11.7417 4.44673 11.8667 4.42573 12 4.42506C12.1333 4.4244 12.2583 4.4454 12.375 4.48806C12.4917 4.53073 12.6 4.6014 12.7 4.70006L16.3 8.30006C16.5 8.50006 16.596 8.7334 16.588 9.00006C16.58 9.26673 16.484 9.50006 16.3 9.70006C16.1 9.90006 15.8627 10.0044 15.588 10.0131C15.3133 10.0217 15.0757 9.92573 14.875 9.72506L13 7.85006V15.0001C13 15.2834 12.904 15.5211 12.712 15.7131C12.52 15.9051 12.2827 16.0007 12 16.0001C11.7173 15.9994 11.48 15.9034 11.288 15.7121C11.096 15.5207 11 15.2834 11 15.0001V7.85006Z" fill="#838383"/></svg>
                            </div>
                            {uploadedFile
                                ? uploadedFile.name
                                : 'Upload Media'}
                            </div>
                            <Form.Control
                            type="file"
                            onChange={handleChange}
                            ref={inputRef}
                            className="d-none"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className='form-fild pt-3'> 
                <label className='d-flex align-items-center gap-1 mb-1'>
                    <span>Title</span> <svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.4" d="M6.4987 12.4173C9.49024 12.4173 11.9154 9.99219 11.9154 7.00065C11.9154 4.00911 9.49024 1.58398 6.4987 1.58398C3.50716 1.58398 1.08203 4.00911 1.08203 7.00065C1.08203 9.99219 3.50716 12.4173 6.4987 12.4173Z" fill="#B0B0B0"/><path d="M6.5 7.94857C6.72208 7.94857 6.90625 7.7644 6.90625 7.54232V4.83398C6.90625 4.6119 6.72208 4.42773 6.5 4.42773C6.27792 4.42773 6.09375 4.6119 6.09375 4.83398V7.54232C6.09375 7.7644 6.27792 7.94857 6.5 7.94857Z" fill="#B0B0B0"/><path d="M6.99703 8.96008C6.96995 8.89508 6.93203 8.83549 6.88328 8.78133C6.82911 8.73258 6.76953 8.69466 6.70453 8.66758C6.57453 8.61341 6.42286 8.61341 6.29286 8.66758C6.22786 8.69466 6.16828 8.73258 6.11411 8.78133C6.06536 8.83549 6.02745 8.89508 6.00036 8.96008C5.97328 9.02508 5.95703 9.09549 5.95703 9.16591C5.95703 9.23633 5.97328 9.30674 6.00036 9.37174C6.02745 9.44216 6.06536 9.49633 6.11411 9.55049C6.16828 9.59924 6.22786 9.63716 6.29286 9.66424C6.35786 9.69133 6.42828 9.70758 6.4987 9.70758C6.56911 9.70758 6.63953 9.69133 6.70453 9.66424C6.76953 9.63716 6.82911 9.59924 6.88328 9.55049C6.93203 9.49633 6.96995 9.44216 6.99703 9.37174C7.02411 9.30674 7.04036 9.23633 7.04036 9.16591C7.04036 9.09549 7.02411 9.02508 6.99703 8.96008Z" fill="#B0B0B0"/></svg>
                </label>        
                <input type="text" className="form-control p-3" placeholder='Expense title' />
            </div>
            <div className='form-fild pt-3'> 
                <label className='d-flex align-items-center gap-1 mb-1'>
                    Price
                </label>    
                <div className='input-box-price position-relative'>
                    <span className='price-carr'>₦</span>
                    <input type="text" className="form-control p-3" placeholder='Price' />
                </div>    
            </div>
            
            <Form.Group className="mb-3 mt-3" controlId="exampleForm.ControlTextarea1"> 
                <Form.Label>Description</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="Message" />
            </Form.Group>

          </div>
        </div>
      </Modal.Body>
      <Modal.Footer className="footer-step-form p-4 pb-3 modal-footer-box d-flex align-items-center gap-2 pt-1 justify-content-md-end justify-content-center mt-0">
        <Button variant="light" className='btn btn-grey' onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" className="btn btn-primary">
          Submit
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default AddExpensesModal