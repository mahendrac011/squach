import Link from 'next/link'
import React, { useRef, useState } from 'react'
import { Form } from 'react-bootstrap'
import { DatePicker } from "rsuite";
import "rsuite/dist/rsuite.min.css";
const BasicInfo = () => {
        const rangePickerRef = useRef<HTMLDivElement>(null);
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
    <div className='basic-info-sec form-box-sec bg-gray'>
        <div className='inner-info-sec'>
            <Form className='position-relative'>    
                <div className='row'> 
                    <div className='col-md-6'>
                        <div className='left-box row'>
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label className='d-flex gap-1'>Title <span><svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.4" d="M6.50065 12.4173C9.49219 12.4173 11.9173 9.99219 11.9173 7.00065C11.9173 4.00911 9.49219 1.58398 6.50065 1.58398C3.50911 1.58398 1.08398 4.00911 1.08398 7.00065C1.08398 9.99219 3.50911 12.4173 6.50065 12.4173Z" fill="#B0B0B0"/><path d="M6.5 7.94857C6.72208 7.94857 6.90625 7.7644 6.90625 7.54232V4.83398C6.90625 4.6119 6.72208 4.42773 6.5 4.42773C6.27792 4.42773 6.09375 4.6119 6.09375 4.83398V7.54232C6.09375 7.7644 6.27792 7.94857 6.5 7.94857Z" fill="#B0B0B0"/><path d="M6.99898 8.96008C6.9719 8.89508 6.93398 8.83549 6.88523 8.78133C6.83107 8.73258 6.77148 8.69466 6.70648 8.66758C6.57648 8.61341 6.42482 8.61341 6.29482 8.66758C6.22982 8.69466 6.17023 8.73258 6.11607 8.78133C6.06732 8.83549 6.0294 8.89508 6.00232 8.96008C5.97523 9.02508 5.95898 9.09549 5.95898 9.16591C5.95898 9.23633 5.97523 9.30674 6.00232 9.37174C6.0294 9.44216 6.06732 9.49633 6.11607 9.55049C6.17023 9.59924 6.22982 9.63716 6.29482 9.66424C6.35982 9.69133 6.43023 9.70758 6.50065 9.70758C6.57107 9.70758 6.64148 9.69133 6.70648 9.66424C6.77148 9.63716 6.83107 9.59924 6.88523 9.55049C6.93398 9.49633 6.9719 9.44216 6.99898 9.37174C7.02607 9.30674 7.04232 9.23633 7.04232 9.16591C7.04232 9.09549 7.02607 9.02508 6.99898 8.96008Z" fill="#B0B0B0"/></svg></span></Form.Label>
                                    <Form.Control type="text" placeholder="Enter Title"  aria-label="Enter Group name here" />
                                </div>
                            </div> 
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Vehicle Category</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>-- Select Value --</option>
                                        <option value="1">Motorcycle</option>
                                        <option value="2">Bicycle</option>
                                        <option value="3">Car</option>
                                        <option value="4">Scooters</option>
                                    </Form.Select>
                                </div>
                            </div>  
                            
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Modal</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>-- Select Value --</option>
                                        <option value="1">Job Designation1</option>
                                        <option value="2">Job Designation2</option>
                                    </Form.Select>
                                </div>
                            </div>  
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Brand</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>-- Select Value --</option>
                                        <option value="1">Brand 1</option>
                                        <option value="2">Brand 2</option>
                                        <option value="3">Brand 3</option>
                                        <option value="4">Brand 4</option>
                                    </Form.Select>
                                </div>
                            </div>  
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Date of Purchase</Form.Label>
                                    <div
                                    ref={rangePickerRef}
                                    style={{ display: "block" }}
                                    className="time-date-picker-bg w-100"
                                    >
                                    <DatePicker placeholder="Select Date" className="date-time-picker" />
                                    </div>
                                </div>
                            </div>   
                        </div>
                    </div>
                    <div className='col-md-6'>
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Listing Type</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>-- Select Value --</option>
                                        <option value="1">Sell</option>
                                        <option value="2">Exchange</option>
                                        <option value="3">Rent</option>
                                    </Form.Select>
                                </div>
                            </div>  
                            <div className='col-md-12'>
                                <div className="form-group mb-24 position-relative">
                                    <Form.Label className='d-flex gap-1'>Address </Form.Label>
                                    <div className='form-input-box position-relative'>
                                        <span className='left-icons'><svg width="18" height="22" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 8.5C12 9.29565 11.6839 10.0587 11.1213 10.6213C10.5587 11.1839 9.79565 11.5 9 11.5C8.20435 11.5 7.44129 11.1839 6.87868 10.6213C6.31607 10.0587 6 9.29565 6 8.5C6 7.70435 6.31607 6.94129 6.87868 6.37868C7.44129 5.81607 8.20435 5.5 9 5.5C9.79565 5.5 10.5587 5.81607 11.1213 6.37868C11.6839 6.94129 12 7.70435 12 8.5Z" stroke="#838383" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 19C15 20.105 12.314 21 9 21C5.686 21 3 20.105 3 19M9 1C13.059 1 16.5 4.428 16.5 8.587C16.5 12.812 13.003 15.777 9.773 17.793C9.53785 17.9283 9.2713 17.9995 9 17.9995C8.7287 17.9995 8.46215 17.9283 8.227 17.793C5.003 15.757 1.5 12.827 1.5 8.587C1.5 4.428 4.941 1 9 1Z" stroke="#838383" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                        </span>
                                        <Form.Control type="text" placeholder=""  aria-label="Enter Group name here" />
                                        <span className='right-icons'>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_19316_82053)"><path d="M22.5 11.25H20.2153C20.0376 9.3301 19.1939 7.53282 17.8306 6.16944C16.4672 4.80606 14.6699 3.96244 12.75 3.78469V1.5C12.75 1.30109 12.671 1.11032 12.5303 0.96967C12.3897 0.829018 12.1989 0.75 12 0.75C11.8011 0.75 11.6103 0.829018 11.4697 0.96967C11.329 1.11032 11.25 1.30109 11.25 1.5V3.78469C9.3301 3.96244 7.53282 4.80606 6.16944 6.16944C4.80606 7.53282 3.96244 9.3301 3.78469 11.25H1.5C1.30109 11.25 1.11032 11.329 0.96967 11.4697C0.829018 11.6103 0.75 11.8011 0.75 12C0.75 12.1989 0.829018 12.3897 0.96967 12.5303C1.11032 12.671 1.30109 12.75 1.5 12.75H3.78469C3.96244 14.6699 4.80606 16.4672 6.16944 17.8306C7.53282 19.1939 9.3301 20.0376 11.25 20.2153V22.5C11.25 22.6989 11.329 22.8897 11.4697 23.0303C11.6103 23.171 11.8011 23.25 12 23.25C12.1989 23.25 12.3897 23.171 12.5303 23.0303C12.671 22.8897 12.75 22.6989 12.75 22.5V20.2153C14.6699 20.0376 16.4672 19.1939 17.8306 17.8306C19.1939 16.4672 20.0376 14.6699 20.2153 12.75H22.5C22.6989 12.75 22.8897 12.671 23.0303 12.5303C23.171 12.3897 23.25 12.1989 23.25 12C23.25 11.8011 23.171 11.6103 23.0303 11.4697C22.8897 11.329 22.6989 11.25 22.5 11.25ZM12 18.75C10.665 18.75 9.35993 18.3541 8.2499 17.6124C7.13987 16.8707 6.2747 15.8165 5.76381 14.5831C5.25292 13.3497 5.11925 11.9925 5.3797 10.6831C5.64015 9.37377 6.28302 8.17103 7.22703 7.22703C8.17103 6.28302 9.37377 5.64015 10.6831 5.3797C11.9925 5.11925 13.3497 5.25292 14.5831 5.76381C15.8165 6.2747 16.8707 7.13987 17.6124 8.2499C18.3541 9.35993 18.75 10.665 18.75 12C18.748 13.7896 18.0362 15.5053 16.7708 16.7708C15.5053 18.0362 13.7896 18.748 12 18.75ZM12 8.25C11.2583 8.25 10.5333 8.46993 9.91661 8.88199C9.29993 9.29404 8.81928 9.87971 8.53545 10.5649C8.25162 11.2502 8.17736 12.0042 8.32205 12.7316C8.46675 13.459 8.8239 14.1272 9.34835 14.6517C9.8728 15.1761 10.541 15.5333 11.2684 15.6779C11.9958 15.8226 12.7498 15.7484 13.4351 15.4645C14.1203 15.1807 14.706 14.7001 15.118 14.0834C15.5301 13.4667 15.75 12.7417 15.75 12C15.75 11.0054 15.3549 10.0516 14.6517 9.34835C13.9484 8.64509 12.9946 8.25 12 8.25ZM12 14.25C11.555 14.25 11.12 14.118 10.75 13.8708C10.38 13.6236 10.0916 13.2722 9.92127 12.861C9.75097 12.4499 9.70642 11.9975 9.79323 11.561C9.88005 11.1246 10.0943 10.7237 10.409 10.409C10.7237 10.0943 11.1246 9.88005 11.561 9.79323C11.9975 9.70642 12.4499 9.75097 12.861 9.92127C13.2722 10.0916 13.6236 10.38 13.8708 10.75C14.118 11.12 14.25 11.555 14.25 12C14.25 12.5967 14.0129 13.169 13.591 13.591C13.169 14.0129 12.5967 14.25 12 14.25Z" fill="#838383"/></g><defs><clipPath id="clip0_19316_82053"><rect width="24" height="24" fill="white"/></clipPath></defs></svg>                                        </span>
                                    </div>
                                </div>
                            </div> 
                             <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label className='d-flex gap-1'>Postal Code</Form.Label>
                                    <Form.Control type="text" placeholder=""  aria-label="Enter Group name here" />
                                </div>
                            </div>
                            <div className='col-md-12'>
                                <div className="form-group mb-1 h-100">
                                    <Form.Label className='d-flex gap-1'>Job Description </Form.Label>
                                    <Form.Control as="textarea" placeholder="Description" className="" rows={5}/>
                                </div>
                            </div>
                    </div>

                </div>
            </Form>
        </div>
    </div>
  )
}

export default BasicInfo