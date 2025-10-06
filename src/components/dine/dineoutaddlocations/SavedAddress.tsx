"use client";
import React from 'react'
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import SplitButton from 'react-bootstrap/SplitButton';

const SavedAddress = () => {
    return (
        <div className='sec-saved-address'>
            <h3 className='card-heading'>Saved Address</h3>
            <div className='card card-saved-address'>
                <div className='d-flex'>
                    <div className='icbox'>
                        <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.51602 2.41205L3.02435 5.91205C2.27435 6.49538 1.66602 7.73705 1.66602 8.67872V14.8537C1.66602 16.787 3.24102 18.3704 5.17435 18.3704H14.8243C16.7577 18.3704 18.3327 16.787 18.3327 14.862V8.79538C18.3327 7.78705 17.6577 6.49538 16.8327 5.92038L11.6827 2.31205C10.516 1.49538 8.64102 1.53705 7.51602 2.41205Z" stroke="#262626" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M10 15.0371V12.5371" stroke="#262626" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <div className='flex-grow-1'>
                        <div className="title">
                            <strong> Home </strong>
                            <span className='separator'>•</span>
                            <span className='hours-box'>20 m</span>
                            <span className="selected-tag"> Currently Selected </span>
                        </div>
                        <p className="m-0">1874 Magnolia Lane, Springfield, IL 62704</p>
                    </div>
                    <div className="menu">
                        <Dropdown  align={'end'}>
                            <Dropdown.Toggle variant="light">
                                <i className="bi bi-three-dots-vertical"></i>
                            </Dropdown.Toggle>

                            <Dropdown.Menu>
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </div>
            <div className='card card-saved-address'>
                <div className='d-flex'>
                    <div className='icbox'>
                        <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.0004 11.8538C8.22539 11.8538 6.77539 10.4121 6.77539 8.62878C6.77539 6.84544 8.22539 5.41211 10.0004 5.41211C11.7754 5.41211 13.2254 6.85378 13.2254 8.63711C13.2254 10.4204 11.7754 11.8538 10.0004 11.8538ZM10.0004 6.66211C8.91706 6.66211 8.02539 7.54544 8.02539 8.63711C8.02539 9.72878 8.90872 10.6121 10.0004 10.6121C11.0921 10.6121 11.9754 9.72878 11.9754 8.63711C11.9754 7.54544 11.0837 6.66211 10.0004 6.66211Z" fill="#262626" />
                            <path d="M9.99941 19.0119C8.76608 19.0119 7.52441 18.5452 6.55775 17.6202C4.09941 15.2536 1.38275 11.4786 2.40775 6.98691C3.33275 2.91191 6.89108 1.08691 9.99941 1.08691C9.99941 1.08691 9.99941 1.08691 10.0077 1.08691C13.1161 1.08691 16.6744 2.91191 17.5994 6.99525C18.6161 11.4869 15.8994 15.2536 13.4411 17.6202C12.4744 18.5452 11.2327 19.0119 9.99941 19.0119ZM9.99941 2.33691C7.57441 2.33691 4.45775 3.62858 3.63275 7.26191C2.73275 11.1869 5.19941 14.5702 7.43275 16.7119C8.87441 18.1036 11.1327 18.1036 12.5744 16.7119C14.7994 14.5702 17.2661 11.1869 16.3827 7.26191C15.5494 3.62858 12.4244 2.33691 9.99941 2.33691Z" fill="#262626" />
                        </svg>

                    </div>
                    <div className='flex-grow-1'>
                        <div className="title">
                            <strong> Rosewood Cottage </strong>
                            <span className='separator'>•</span>
                            <span className='hours-box'>2 day</span>
                        </div>
                        <p className="m-0">1874 Magnolia Lane, Springfield, IL 62704</p>
                    </div>
                    <div className="menu">
                      <Dropdown align={'end'}>
                            <Dropdown.Toggle variant="light">
                                <i className="bi bi-three-dots-vertical"></i>
                            </Dropdown.Toggle>

                            <Dropdown.Menu>
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </div>
            <div className='card card-saved-address'>
                <div className='d-flex'>
                    <div className='icbox'>
                        <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.0004 11.8538C8.22539 11.8538 6.77539 10.4121 6.77539 8.62878C6.77539 6.84544 8.22539 5.41211 10.0004 5.41211C11.7754 5.41211 13.2254 6.85378 13.2254 8.63711C13.2254 10.4204 11.7754 11.8538 10.0004 11.8538ZM10.0004 6.66211C8.91706 6.66211 8.02539 7.54544 8.02539 8.63711C8.02539 9.72878 8.90872 10.6121 10.0004 10.6121C11.0921 10.6121 11.9754 9.72878 11.9754 8.63711C11.9754 7.54544 11.0837 6.66211 10.0004 6.66211Z" fill="#262626" />
                            <path d="M9.99941 19.0119C8.76608 19.0119 7.52441 18.5452 6.55775 17.6202C4.09941 15.2536 1.38275 11.4786 2.40775 6.98691C3.33275 2.91191 6.89108 1.08691 9.99941 1.08691C9.99941 1.08691 9.99941 1.08691 10.0077 1.08691C13.1161 1.08691 16.6744 2.91191 17.5994 6.99525C18.6161 11.4869 15.8994 15.2536 13.4411 17.6202C12.4744 18.5452 11.2327 19.0119 9.99941 19.0119ZM9.99941 2.33691C7.57441 2.33691 4.45775 3.62858 3.63275 7.26191C2.73275 11.1869 5.19941 14.5702 7.43275 16.7119C8.87441 18.1036 11.1327 18.1036 12.5744 16.7119C14.7994 14.5702 17.2661 11.1869 16.3827 7.26191C15.5494 3.62858 12.4244 2.33691 9.99941 2.33691Z" fill="#262626" />
                        </svg>

                    </div>
                    <div className='flex-grow-1'>
                        <div className="title">
                            <strong> Baket Street </strong>
                            <span className='separator'>•</span>
                            <span className='hours-box'>8 day</span>
                        </div>
                        <p className="m-0">1813 Feathers Hooves Drive, Patchogue, NY 11772</p>
                    </div>
                    <div className="menu">
                    <Dropdown  align={'end'}>
                            <Dropdown.Toggle variant="light">
                                <i className="bi bi-three-dots-vertical"></i>
                            </Dropdown.Toggle>

                            <Dropdown.Menu>
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </div>
            <div className='card card-saved-address'>
                <div className='d-flex'>
                    <div className='icbox'>
                        <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.833984 18.3779H19.1673" stroke="#262626" strokeWidth="1.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M16.4824 18.3866V14.6699" stroke="#262626" strokeWidth="1.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M16.4994 9.11914C15.4827 9.11914 14.666 9.93582 14.666 10.9525V12.8441C14.666 13.8608 15.4827 14.6775 16.4994 14.6775C17.516 14.6775 18.3327 13.8608 18.3327 12.8441V10.9525C18.3327 9.93582 17.516 9.11914 16.4994 9.11914Z" stroke="#262626" strokeWidth="1.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M1.75 18.3777V5.06942C1.75 3.39442 2.58338 2.55273 4.24171 2.55273H9.43336C11.0917 2.55273 11.9167 3.39442 11.9167 5.06942V18.3777" stroke="#262626" strokeWidth="1.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M4.83398 6.91992H8.95899" stroke="#262626" strokeWidth="1.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M4.83398 10.0449H8.95899" stroke="#262626" strokeWidth="1.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M6.875 18.3779V15.2529" stroke="#262626" strokeWidth="1.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <div className='flex-grow-1'>
                        <div className="title">
                            <strong> Office </strong>
                            <span className='separator'>•</span>
                            <span className='hours-box'>8 day</span>
                        </div>
                        <p className="m-0">2507 Sunset Grove Lane, Irvine, CA 92618</p>
                    </div>
                    <div className="menu">
                    <Dropdown  align={'end'}>
                            <Dropdown.Toggle variant="light">
                                <i className="bi bi-three-dots-vertical"></i>
                            </Dropdown.Toggle>

                            <Dropdown.Menu>
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default SavedAddress
