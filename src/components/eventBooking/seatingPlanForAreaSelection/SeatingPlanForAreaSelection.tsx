import Link from 'next/link'
import React, { useRef, useState } from 'react'
import '../../../app/flags.css'
import { Button, Dropdown, Form } from 'react-bootstrap'
import LanguageSwitcherCountryName from '@/app/LanguageSwitcherCountryName'
import AddMoreFloorModal from './AddMoreFloorModal'

const SeatingPlanForAreaSelection = () => {
    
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
    
        const [showFloor, setShowFloor] = useState(false);        
        const handleFloor = () => {
            setShowFloor(true);
        };
        const handleCloseAll = () => {
            setShowFloor(false);
        };

  return (
    <div className='basic-info-sec form-box-sec bg-gray pt-4'>
        <div className='inner-info-sec'>
            <Form className='position-relative'>    
                <div className='row'> 
                    <div className='col-lg-4 col-md-5'>
                        <div className='left-box row'>
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Event Type</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>Psychical/On site</option>
                                        <option value="1">Psychical/On site</option>
                                        <option value="2">Psychical/Off site</option>
                                    </Form.Select>
                                </div>
                            </div> 
                            <div className='col-md-12'>
                                <div className="form-group mb-24 dropdown-card-box">
                                    <Form.Label>Arrangement type</Form.Label>
                                    <Dropdown className="cust-dropdown-box">
                                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0 d-flex align-items-center  justify-content-between w-100 gap-2">
                                           <div className='left-text'>
                                                <h6>Accessing Areas</h6>
                                                <span>(Access to particular section of a floor plan)</span>
                                           </div>
                                           <span className='right-icons'>
                                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect y="32" width="32" height="32" rx="16" transform="rotate(-90 0 32)" fill="white"/><path d="M21 14L16 19L11 14" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                           </span>
                                        </Dropdown.Toggle>

                                        <Dropdown.Menu align="start" className='w-100'>
                                            <Dropdown.Item href="#/action-1">
                                                <div className='d-flex align-items-center'>
                                                    <div className='left-text'>
                                                        <h6>Sitting Spaces</h6>
                                                        <span>(multiple spaces with seats to choose from)</span>
                                                    </div>
                                                </div>
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#/action-2">
                                                <div className='d-flex align-items-center'>
                                                    <div className='left-text'>
                                                        <h6>Sitting Spaces</h6>
                                                        <span>(multiple spaces with seats to choose from)</span>
                                                    </div>
                                                </div>
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#/action-5">
                                                <div className='d-flex align-items-center'>
                                                    <div className='left-text'>
                                                        <h6>Sitting Spaces</h6>
                                                        <span>(multiple spaces with seats to choose from)</span>
                                                    </div>
                                                </div>
                                            </Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </div>
                            </div>  

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label className='d-flex gap-1'>Venue Name </Form.Label>
                                    <Form.Control type="text" placeholder="Enter Group name here"  aria-label="Arcca" />
                                </div>
                            </div> 

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Venue Type</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>Odditorium/Theater</option>
                                        <option value="1">Odditorium/Theater 1</option>
                                        <option value="2">Odditorium/Theater 2</option>
                                    </Form.Select>
                                </div>
                            </div> 

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label className='d-flex gap-1'>Enter Full Address <span><svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.4" d="M6.50065 12.4173C9.49219 12.4173 11.9173 9.99219 11.9173 7.00065C11.9173 4.00911 9.49219 1.58398 6.50065 1.58398C3.50911 1.58398 1.08398 4.00911 1.08398 7.00065C1.08398 9.99219 3.50911 12.4173 6.50065 12.4173Z" fill="#B0B0B0"/><path d="M6.5 7.94857C6.72208 7.94857 6.90625 7.7644 6.90625 7.54232V4.83398C6.90625 4.6119 6.72208 4.42773 6.5 4.42773C6.27792 4.42773 6.09375 4.6119 6.09375 4.83398V7.54232C6.09375 7.7644 6.27792 7.94857 6.5 7.94857Z" fill="#B0B0B0"/><path d="M6.99898 8.96008C6.9719 8.89508 6.93398 8.83549 6.88523 8.78133C6.83107 8.73258 6.77148 8.69466 6.70648 8.66758C6.57648 8.61341 6.42482 8.61341 6.29482 8.66758C6.22982 8.69466 6.17023 8.73258 6.11607 8.78133C6.06732 8.83549 6.0294 8.89508 6.00232 8.96008C5.97523 9.02508 5.95898 9.09549 5.95898 9.16591C5.95898 9.23633 5.97523 9.30674 6.00232 9.37174C6.0294 9.44216 6.06732 9.49633 6.11607 9.55049C6.17023 9.59924 6.22982 9.63716 6.29482 9.66424C6.35982 9.69133 6.43023 9.70758 6.50065 9.70758C6.57107 9.70758 6.64148 9.69133 6.70648 9.66424C6.77148 9.63716 6.83107 9.59924 6.88523 9.55049C6.93398 9.49633 6.9719 9.44216 6.99898 9.37174C7.02607 9.30674 7.04232 9.23633 7.04232 9.16591C7.04232 9.09549 7.02607 9.02508 6.99898 8.96008Z" fill="#B0B0B0"/></svg></span></Form.Label>
                                    <Form.Control as="textarea" placeholder="Write Description here..." className="height-box-min"/>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className='col-lg-8 col-md-7 mb-0'>
                        <div className='row'>
                            <div className='col-md-6'>
                                <div className='position-relative location-lung-box'>
                                    <div className="form-group mb-24">
                                        <Form.Label >Country</Form.Label>
                                        <LanguageSwitcherCountryName  paramKey="lang1"/>
                                    </div>
                                </div>
                            </div>
                            <div className='col-md-6'>
                                <div className="form-group mb-24">
                                    <Form.Label >City</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>Arcca</option>
                                        <option value="1">Arcca1</option>
                                        <option value="2">Arcca2</option>
                                    </Form.Select>
                                </div>
                            </div> 

                            <div className='col-lg-12'>  
                                <div className="form-group mb-24 border-box-upload">
                                    <Form.Label className='d-block'>Upload Event Plan</Form.Label>
                                    <div onClick={triggerUpload}
                                    onDrop={handleDrop}
                                    onDragOver={(e) => e.preventDefault()}
                                    className="border-upload text-center d-flex align-items-center border-0 justify-content-center"
                                    style={{
                                        height: '220px',
                                        width: '100%',
                                        aspectRatio: '3 / 1',
                                        cursor: 'pointer',
                                    }}
                                    >
                                    <div className="text-muted small">
                                        <div className="fs-4 mb-2">
                                            <svg width="28" height="27" viewBox="0 0 28 27" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.0005 2.34961C11.7819 2.34961 9.61317 3.00749 7.7685 4.24006C5.92383 5.47263 4.48608 7.22453 3.63707 9.27422C2.78806 11.3239 2.56592 13.5793 2.99874 15.7553C3.43157 17.9312 4.49991 19.9299 6.06867 21.4987C7.63743 23.0674 9.63616 24.1358 11.8121 24.5686C13.988 25.0014 16.2435 24.7793 18.2931 23.9303C20.3428 23.0813 22.0947 21.6435 23.3273 19.7989C24.5599 17.9542 25.2177 15.7854 25.2177 13.5669C25.2144 10.5929 24.0316 7.74165 21.9286 5.63872C19.8257 3.53578 16.9745 2.35291 14.0005 2.34961ZM14.0005 22.2914C12.2749 22.2914 10.5881 21.7797 9.15338 20.8211C7.71864 19.8624 6.60039 18.4998 5.94005 16.9056C5.27971 15.3114 5.10694 13.5572 5.44357 11.8648C5.78021 10.1724 6.61114 8.61784 7.83129 7.3977C9.05144 6.17755 10.606 5.34661 12.2984 5.00998C13.9908 4.67334 15.745 4.84611 17.3392 5.50645C18.9334 6.16679 20.296 7.28504 21.2547 8.71978C22.2133 10.1545 22.725 11.8413 22.725 13.5669C22.7225 15.88 21.8026 18.0977 20.1669 19.7333C18.5313 21.369 16.3136 22.2889 14.0005 22.2914ZM19.4014 13.5669C19.4014 13.8974 19.2701 14.2145 19.0363 14.4482C18.8026 14.6819 18.4856 14.8132 18.155 14.8132H15.2468V17.7214C15.2468 18.052 15.1155 18.369 14.8818 18.6027C14.6481 18.8365 14.331 18.9678 14.0005 18.9678C13.6699 18.9678 13.3529 18.8365 13.1192 18.6027C12.8854 18.369 12.7541 18.052 12.7541 17.7214V14.8132H9.84593C9.51538 14.8132 9.19836 14.6819 8.96462 14.4482C8.73088 14.2145 8.59957 13.8974 8.59957 13.5669C8.59957 13.2363 8.73088 12.9193 8.96462 12.6856C9.19836 12.4518 9.51538 12.3205 9.84593 12.3205H12.7541V9.41233C12.7541 9.08178 12.8854 8.76476 13.1192 8.53102C13.3529 8.29728 13.6699 8.16597 14.0005 8.16597C14.331 8.16597 14.6481 8.29728 14.8818 8.53102C15.1155 8.76476 15.2468 9.08178 15.2468 9.41233V12.3205H18.155C18.4856 12.3205 18.8026 12.4518 19.0363 12.6856C19.2701 12.9193 19.4014 13.2363 19.4014 13.5669Z" fill="#838383"/></svg>
                                        </div>
                                        {uploadedFile ? (
                                            uploadedFile.name
                                        ) : (
                                            <>Upload Event Banner</>
                                        )}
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

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Create Floor Plan</Form.Label>
                                    <div className='floor-plan-box d-flex gap-2 mb-2 align-items-center'>
                                        <div className='form-left-box p-16 box-card'>
                                            <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                                                <div className='floor-box-left'>
                                                    <h2>Couples Box</h2>
                                                    <h3>Section 1</h3>
                                                </div>
                                                <div className='floor-box-right'>
                                                    <ul className='d-flex gap-3 list-unstyled'>
                                                        <li className='text-center'>40<span className='d-block'>Max Capacity</span></li>
                                                        <li className='text-center'>$69<span className='d-block'>Price</span></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='right-box-delete position-relative d-flex flex-column'>
                                            <Link href="" className='delete-box'>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className='floor-plan-box d-flex gap-2 mb-2 align-items-center'>
                                        <div className='form-left-box p-16 box-card'>
                                            <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                                                <div className='floor-box-left'>
                                                    <h2>Female Box</h2>
                                                    <h3>Section 2</h3>
                                                </div>
                                                <div className='floor-box-right'>
                                                    <ul className='d-flex gap-3 list-unstyled'>
                                                        <li className='text-center'>40<span className='d-block'>Max Capacity</span></li>
                                                        <li className='text-center'>$69<span className='d-block'>Price</span></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='right-box-delete position-relative d-flex flex-column'>
                                            <Link href="" className='delete-box'>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className='floor-plan-box d-flex gap-2 mb-2 align-items-center'>
                                        <div className='form-left-box p-16 box-card'>
                                            <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                                                <div className='floor-box-left'>
                                                    <h2>Male Box</h2>
                                                    <h3>Section 3</h3>
                                                </div>
                                                <div className='floor-box-right'>
                                                    <ul className='d-flex gap-3 list-unstyled'>
                                                        <li className='text-center'>40<span className='d-block'>Max Capacity</span></li>
                                                        <li className='text-center'>$69<span className='d-block'>Price</span></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='right-box-delete position-relative d-flex flex-column'>
                                            <Link href="" className='delete-box'>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className='floor-plan-box d-flex gap-2 mb-2 align-items-center'>
                                        <div className='form-left-box p-16 box-card'>
                                            <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                                                <div className='floor-box-left'>
                                                    <h2>Family Box</h2>
                                                    <h3>Section 4</h3>
                                                </div>
                                                <div className='floor-box-right'>
                                                    <ul className='d-flex gap-3 list-unstyled'>
                                                        <li className='text-center'>40<span className='d-block'>Max Capacity</span></li>
                                                        <li className='text-center'>$69<span className='d-block'>Price</span></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='right-box-delete position-relative d-flex flex-column'>
                                            <Link href="" className='delete-box'>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                                            </Link>
                                        </div>
                                    </div>
                                    <div className='floor-plan-box d-flex gap-2 mb-2 align-items-center'>
                                        <div className='form-left-box p-16 box-card'>
                                            <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                                                <div className='floor-box-left'>
                                                    <h2>Experience Box</h2>
                                                    <h3>Section 5</h3>
                                                </div>
                                                <div className='floor-box-right'>
                                                    <ul className='d-flex gap-3 list-unstyled'>
                                                        <li className='text-center'>250<span className='d-block'>Max Capacity</span></li>
                                                        <li className='text-center'>Free<span className='d-block'>Price</span></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='right-box-delete position-relative d-flex flex-column'>
                                            <Link href="" className='delete-box'>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                                            </Link>
                                        </div>
                                    </div>

                                    <Button type='button' className='btn btn-more-floor mt-2' onClick={handleFloor}>+ Add More</Button>
                                </div>
                            </div> 


                        </div>
                    </div>
                </div>
            </Form>
        </div>
        
        <AddMoreFloorModal show={showFloor} handleClose={handleCloseAll}/>

    </div>
  )
}

export default SeatingPlanForAreaSelection