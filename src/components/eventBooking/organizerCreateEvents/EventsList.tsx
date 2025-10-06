import Link from 'next/link'
import React from 'react'
import { Dropdown } from 'react-bootstrap'

const EventsList = () => {
  return (
    <div className='events-list-sec'>
        <div className='events-list-box d-flex align-items-center gap-2 justify-content-between flex-wrap box-card p-16'>
            <div className='d-flex align-items-center gap-2 left-box'>
                <div className='date-box text-center'>
                    10 <span className='d-block'>June</span>
                </div>
                <div className='details-list'>
                    <h2>International Band Music</h2>
                    <ul className='p-0 list-unstyled m-0 d-flex align-items-center gap-1 flex-wrap'>
                        <li className='txet-purple'>#Music Concert</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Paid</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Public</li>
                    </ul>
                </div>
            </div>
            <div className='listing-box'>
                <ul className='d-flex list-unstyled align-items-center gap-2'>
                    <li className='text-center'>
                        234 <span className='d-block'>Interested</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        152 <span className='d-block'>Bookings</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        06 <span className='d-block'>Sections</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        630 <span className='d-block'>Max Capacity</span>
                    </li>
                </ul>
            </div>
            <div className='enclava-text'>
                <h6>Enclave Gardens Event Center</h6>
                <p className='m-0 p-0'>3a Justice E.P. Sowah Ave, Accra, Ghana</p>
            </div>
            <div className='events-btn d-flex align-items-center gap-2'>
                <Link className='btn-small-box btn-red-box d-flex align-items-center gap-1 text-center' href="">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M8.00096 5.94997C8.00096 5.37797 7.80946 4.85214 7.48686 4.43108C7.31891 4.21188 7.36046 3.89804 7.57966 3.73009C7.79886 3.56214 8.11266 3.60368 8.28066 3.82287C8.73231 4.41236 9.00096 5.15052 9.00096 5.94997C9.00096 6.78317 8.70916 7.54962 8.22266 8.15067C8.04891 8.36532 7.73406 8.39847 7.51941 8.22472C7.30481 8.05097 7.27161 7.73612 7.44536 7.52152C7.79306 7.09197 8.00096 6.54592 8.00096 5.94997Z" fill="white"/><path fill-rule="evenodd" clip-rule="evenodd" d="M4 5.95001C4 5.37726 4.19199 4.8508 4.51538 4.42946C4.68351 4.2104 4.64223 3.89653 4.42317 3.72839C4.20412 3.56026 3.89024 3.60154 3.72211 3.82059C3.26936 4.41047 3 5.14951 3 5.95001C3 6.78256 3.29133 7.54846 3.77719 8.14931C3.95082 8.36406 4.26564 8.39736 4.48037 8.22371C4.6951 8.05011 4.72841 7.73526 4.55478 7.52056C4.20759 7.09116 4 6.54551 4 5.95001Z" fill="white"/><path fill-rule="evenodd" clip-rule="evenodd" d="M5 5.95116C5 6.50346 5.4477 6.95116 6 6.95116C6.5523 6.95116 7 6.50346 7 5.95116C7 5.39891 6.5523 4.95117 6 4.95117C5.4477 4.95117 5 5.39891 5 5.95116Z" fill="white"/><path fill-rule="evenodd" clip-rule="evenodd" d="M10 5.95064C10 4.83461 9.5944 3.8146 8.9219 3.02806C8.74245 2.81817 8.7671 2.50255 8.977 2.3231C9.1869 2.14365 9.5025 2.16832 9.68195 2.37821C10.5034 3.33902 11 4.58748 11 5.95064C11 7.34514 10.4804 8.61954 9.62485 9.58879C9.44215 9.79584 9.12615 9.81554 8.91915 9.63279C8.7121 9.45004 8.6924 9.13409 8.87515 8.92704C9.57555 8.13349 10 7.09224 10 5.95064Z" fill="white"/><path fill-rule="evenodd" clip-rule="evenodd" d="M2 5.95047C2 4.83452 2.40557 3.81456 3.07798 3.02804C3.25742 2.81814 3.23272 2.50253 3.02283 2.32309C2.81294 2.14365 2.49732 2.16833 2.31788 2.37823C1.49649 3.33901 1 4.5874 1 5.95047C1 7.34312 1.51825 8.61592 2.37168 9.58472C2.55421 9.79192 2.87016 9.81192 3.07737 9.62937C3.28457 9.44682 3.30457 9.13087 3.12204 8.92367C2.4233 8.13052 2 7.09052 2 5.95047Z" fill="white"/></svg>
                    <span>LIVE</span>
                </Link>
                <div className='dropDown-box'>
                    <Dropdown className="cust-dropdown-box">
                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
                        </Dropdown.Toggle>

                        <Dropdown.Menu align="end">
                            <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                            <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                            <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
            </div>
        </div>
        <div className='events-list-box d-flex align-items-center gap-2 justify-content-between flex-wrap box-card p-16'>
            <div className='d-flex align-items-center gap-2 left-box'>
                <div className='date-box text-center'>
                    10 <span className='d-block'>June</span>
                </div>
                <div className='details-list'>
                    <h2>International Band Music</h2>
                    <ul className='p-0 list-unstyled m-0 d-flex align-items-center gap-1 flex-wrap'>
                        <li className='txet-purple'>#Music Concert</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Paid</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Public</li>
                    </ul>
                </div>
            </div>
            <div className='listing-box'>
                <ul className='d-flex list-unstyled align-items-center gap-2'>
                    <li className='text-center'>
                        234 <span className='d-block'>Interested</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        152 <span className='d-block'>Bookings</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        06 <span className='d-block'>Sections</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        630 <span className='d-block'>Max Capacity</span>
                    </li>
                </ul>
            </div>
            <div className='enclava-text'>
                <h6>Enclave Gardens Event Center</h6>
                <p className='m-0 p-0'>3a Justice E.P. Sowah Ave, Accra, Ghana</p>
            </div>
            <div className='events-btn d-flex align-items-center gap-2'>
                <Link className='btn-small-box btn-blue-box d-flex align-items-center gap-1 text-center' href="">
                    <span>Upcoming</span>
                </Link>
                <div className='dropDown-box'>
                    <Dropdown className="cust-dropdown-box">
                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
                        </Dropdown.Toggle>

                        <Dropdown.Menu align="end">
                            <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                            <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                            <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
            </div>
        </div>
        <div className='events-list-box d-flex align-items-center gap-2 justify-content-between flex-wrap box-card p-16'>
            <div className='d-flex align-items-center gap-2 left-box'>
                <div className='date-box text-center'>
                    10 <span className='d-block'>June</span>
                </div>
                <div className='details-list'>
                    <h2>International Band Music</h2>
                    <ul className='p-0 list-unstyled m-0 d-flex align-items-center gap-1 flex-wrap'>
                        <li className='txet-purple'>#Music Concert</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Paid</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Public</li>
                    </ul>
                </div>
            </div>
            <div className='listing-box'>
                <ul className='d-flex list-unstyled align-items-center gap-2'>
                    <li className='text-center'>
                        234 <span className='d-block'>Interested</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        152 <span className='d-block'>Bookings</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        06 <span className='d-block'>Sections</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        630 <span className='d-block'>Max Capacity</span>
                    </li>
                </ul>
            </div>
            <div className='enclava-text'>
                <h6>Enclave Gardens Event Center</h6>
                <p className='m-0 p-0'>3a Justice E.P. Sowah Ave, Accra, Ghana</p>
            </div>
            <div className='events-btn d-flex align-items-center gap-2'>
                <Link className='btn-small-box btn-blue-box d-flex align-items-center gap-1 text-center' href="">
                    <span>Upcoming</span>
                </Link>
                <div className='dropDown-box'>
                    <Dropdown className="cust-dropdown-box">
                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
                        </Dropdown.Toggle>

                        <Dropdown.Menu align="end">
                            <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                            <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                            <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
            </div>
        </div>
        <div className='events-list-box d-flex align-items-center gap-2 justify-content-between flex-wrap box-card p-16'>
            <div className='d-flex align-items-center gap-2 left-box'>
                <div className='date-box text-center'>
                    10 <span className='d-block'>June</span>
                </div>
                <div className='details-list'>
                    <h2>International Band Music</h2>
                    <ul className='p-0 list-unstyled m-0 d-flex align-items-center gap-1 flex-wrap'>
                        <li className='txet-purple'>#Music Concert</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Paid</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Public</li>
                    </ul>
                </div>
            </div>
            <div className='listing-box'>
                <ul className='d-flex list-unstyled align-items-center gap-2'>
                    <li className='text-center'>
                        234 <span className='d-block'>Interested</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        152 <span className='d-block'>Bookings</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        06 <span className='d-block'>Sections</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        630 <span className='d-block'>Max Capacity</span>
                    </li>
                </ul>
            </div>
            <div className='enclava-text'>
                <h6>Enclave Gardens Event Center</h6>
                <p className='m-0 p-0'>3a Justice E.P. Sowah Ave, Accra, Ghana</p>
            </div>
            <div className='events-btn d-flex align-items-center gap-2'>
                <Link className='btn-small-box btn-blue-box d-flex align-items-center gap-1 text-center' href="">
                   <span>Upcoming</span>
                </Link>
                <div className='dropDown-box'>
                    <Dropdown className="cust-dropdown-box">
                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
                        </Dropdown.Toggle>

                        <Dropdown.Menu align="end">
                            <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                            <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                            <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
            </div>
        </div>
        <div className='events-list-box d-flex align-items-center gap-2 justify-content-between flex-wrap box-card p-16'>
            <div className='d-flex align-items-center gap-2 left-box'>
                <div className='date-box text-center'>
                    10 <span className='d-block'>June</span>
                </div>
                <div className='details-list'>
                    <h2>International Band Music</h2>
                    <ul className='p-0 list-unstyled m-0 d-flex align-items-center gap-1 flex-wrap'>
                        <li className='txet-purple'>#Music Concert</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Paid</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Public</li>
                    </ul>
                </div>
            </div>
            <div className='listing-box'>
                <ul className='d-flex list-unstyled align-items-center gap-2'>
                    <li className='text-center'>
                        234 <span className='d-block'>Interested</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        152 <span className='d-block'>Bookings</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        06 <span className='d-block'>Sections</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        630 <span className='d-block'>Max Capacity</span>
                    </li>
                </ul>
            </div>
            <div className='enclava-text'>
                <h6>Enclave Gardens Event Center</h6>
                <p className='m-0 p-0'>3a Justice E.P. Sowah Ave, Accra, Ghana</p>
            </div>
            <div className='events-btn d-flex align-items-center gap-2'>
                <Link className='btn-small-box d-flex align-items-center gap-1 text-center' href="">
                    <span>Completed</span>
                </Link>
                <div className='dropDown-box'>
                    <Dropdown className="cust-dropdown-box">
                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
                        </Dropdown.Toggle>

                        <Dropdown.Menu align="end">
                            <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                            <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                            <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
            </div>
        </div>
        <div className='events-list-box d-flex align-items-center gap-2 justify-content-between flex-wrap box-card p-16'>
            <div className='d-flex align-items-center gap-2 left-box'>
                <div className='date-box text-center'>
                    10 <span className='d-block'>June</span>
                </div>
                <div className='details-list'>
                    <h2>International Band Music</h2>
                    <ul className='p-0 list-unstyled m-0 d-flex align-items-center gap-1 flex-wrap'>
                        <li className='txet-purple'>#Music Concert</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Paid</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Public</li>
                    </ul>
                </div>
            </div>
            <div className='listing-box'>
                <ul className='d-flex list-unstyled align-items-center gap-2'>
                    <li className='text-center'>
                        234 <span className='d-block'>Interested</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        152 <span className='d-block'>Bookings</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        06 <span className='d-block'>Sections</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        630 <span className='d-block'>Max Capacity</span>
                    </li>
                </ul>
            </div>
            <div className='enclava-text'>
                <h6>Enclave Gardens Event Center</h6>
                <p className='m-0 p-0'>3a Justice E.P. Sowah Ave, Accra, Ghana</p>
            </div>
            <div className='events-btn d-flex align-items-center gap-2'>
                <Link className='btn-small-box d-flex align-items-center gap-1 text-center' href="">
                    <span>Completed</span>
                </Link>
                <div className='dropDown-box'>
                    <Dropdown className="cust-dropdown-box">
                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
                        </Dropdown.Toggle>

                        <Dropdown.Menu align="end">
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

export default EventsList