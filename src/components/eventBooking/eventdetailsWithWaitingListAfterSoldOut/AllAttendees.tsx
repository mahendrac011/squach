"use client";
import Image from "next/image";
import Link from "next/link";
import Orgnaigation01 from "../../../../public/images/attendees-img.png"
import { Dropdown } from "react-bootstrap";

const AllAttendees = () => {
  return (
    <div className='all-attendees-sec'>
        <div className="heading-head mb-4">
            <h5 className="mb-0">All Attendees</h5>
        </div>

        <div className='community-grid-sec'>
            <div className="row">
                <div className="col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <Image src={Orgnaigation01} alt=""></Image>
                                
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
                            <div className="textbox">
                                <h6>Akosua Adiva</h6>
                                <ul className="text-box-card-bottom d-flex align-items-center gap-2 list-unstyled justify-content-center">
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">05</span>
                                        <span className="d-block normal-text">Groups</span>
                                    </li>
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">1.3M</span>
                                        <span className="d-block normal-text">Followers</span>
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-follow">Follow</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <Image src={Orgnaigation01} alt=""></Image>
                                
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
                            <div className="textbox">
                                <h6>Akosua Adiva</h6>
                                <ul className="text-box-card-bottom d-flex align-items-center gap-2 list-unstyled justify-content-center">
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">05</span>
                                        <span className="d-block normal-text">Groups</span>
                                    </li>
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">1.3M</span>
                                        <span className="d-block normal-text">Followers</span>
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-follow">Follow</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <Image src={Orgnaigation01} alt=""></Image>
                                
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
                            <div className="textbox">
                                <h6>Akosua Adiva</h6>
                                <ul className="text-box-card-bottom d-flex align-items-center gap-2 list-unstyled justify-content-center">
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">05</span>
                                        <span className="d-block normal-text">Groups</span>
                                    </li>
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">1.3M</span>
                                        <span className="d-block normal-text">Followers</span>
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-follow">Follow</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <Image src={Orgnaigation01} alt=""></Image>
                                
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
                            <div className="textbox">
                                <h6>Akosua Adiva</h6>
                                <ul className="text-box-card-bottom d-flex align-items-center gap-2 list-unstyled justify-content-center">
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">05</span>
                                        <span className="d-block normal-text">Groups</span>
                                    </li>
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">1.3M</span>
                                        <span className="d-block normal-text">Followers</span>
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-follow">Follow</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <Image src={Orgnaigation01} alt=""></Image>
                                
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
                            <div className="textbox">
                                <h6>Akosua Adiva</h6>
                                <ul className="text-box-card-bottom d-flex align-items-center gap-2 list-unstyled justify-content-center">
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">05</span>
                                        <span className="d-block normal-text">Groups</span>
                                    </li>
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">1.3M</span>
                                        <span className="d-block normal-text">Followers</span>
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-follow">Follow</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <Image src={Orgnaigation01} alt=""></Image>
                                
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
                            <div className="textbox">
                                <h6>Akosua Adiva</h6>
                                <ul className="text-box-card-bottom d-flex align-items-center gap-2 list-unstyled justify-content-center">
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">05</span>
                                        <span className="d-block normal-text">Groups</span>
                                    </li>
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">1.3M</span>
                                        <span className="d-block normal-text">Followers</span>
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-follow">Follow</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <Image src={Orgnaigation01} alt=""></Image>
                                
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
                            <div className="textbox">
                                <h6>Akosua Adiva</h6>
                                <ul className="text-box-card-bottom d-flex align-items-center gap-2 list-unstyled justify-content-center">
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">05</span>
                                        <span className="d-block normal-text">Groups</span>
                                    </li>
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">1.3M</span>
                                        <span className="d-block normal-text">Followers</span>
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-follow">Follow</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <Image src={Orgnaigation01} alt=""></Image>
                                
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
                            <div className="textbox">
                                <h6>Akosua Adiva</h6>
                                <ul className="text-box-card-bottom d-flex align-items-center gap-2 list-unstyled justify-content-center">
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">05</span>
                                        <span className="d-block normal-text">Groups</span>
                                    </li>
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">1.3M</span>
                                        <span className="d-block normal-text">Followers</span>
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-follow">Follow</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <Image src={Orgnaigation01} alt=""></Image>
                                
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
                            <div className="textbox">
                                <h6>Akosua Adiva</h6>
                                <ul className="text-box-card-bottom d-flex align-items-center gap-2 list-unstyled justify-content-center">
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">05</span>
                                        <span className="d-block normal-text">Groups</span>
                                    </li>
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">1.3M</span>
                                        <span className="d-block normal-text">Followers</span>
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-follow">Follow</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <Image src={Orgnaigation01} alt=""></Image>
                                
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
                            <div className="textbox">
                                <h6>Akosua Adiva</h6>
                                <ul className="text-box-card-bottom d-flex align-items-center gap-2 list-unstyled justify-content-center">
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">05</span>
                                        <span className="d-block normal-text">Groups</span>
                                    </li>
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">1.3M</span>
                                        <span className="d-block normal-text">Followers</span>
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-follow">Follow</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <Image src={Orgnaigation01} alt=""></Image>
                                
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
                            <div className="textbox">
                                <h6>Akosua Adiva</h6>
                                <ul className="text-box-card-bottom d-flex align-items-center gap-2 list-unstyled justify-content-center">
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">05</span>
                                        <span className="d-block normal-text">Groups</span>
                                    </li>
                                    <li className="d-flex align-items-center gap-1">
                                        <span className="d-block text-purple">1.3M</span>
                                        <span className="d-block normal-text">Followers</span>
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-follow">Follow</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AllAttendees