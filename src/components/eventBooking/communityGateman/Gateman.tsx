"use client";
import Image from "next/image";
import Link from "next/link";
import Orgnaigation01 from "../../../../public/images/event-top-orgnaigation01.png"
import { Dropdown } from "react-bootstrap";


const Gateman = () => {
  return (
    
        <div className='community-grid-sec'>
              <div className="row">
                <div className="col-xl-3 col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <div className="img-raview-img position-relative">
                                    <Image src={Orgnaigation01} alt=""></Image>
                                    <span className="rating-review d-flex align-items-center gap-1">
                                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10.5" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(5.16406 4.66797)" fill="#DB8AE8"/><path d="M11.2656 6.22846L12.0478 7.79291C12.1545 8.01069 12.4389 8.21957 12.6789 8.25957L14.0967 8.49513C15.0034 8.64624 15.2167 9.30402 14.5634 9.95291L13.4611 11.0551C13.2745 11.2418 13.1723 11.6018 13.23 11.8596L13.5456 13.224C13.7945 14.304 13.2211 14.7218 12.2656 14.1574L10.9367 13.3707C10.6967 13.2285 10.3011 13.2285 10.0567 13.3707L8.72782 14.1574C7.7767 14.7218 7.19893 14.2996 7.44782 13.224L7.76337 11.8596C7.82115 11.6018 7.71893 11.2418 7.53226 11.0551L6.43004 9.95291C5.78115 9.30402 5.99004 8.64624 6.8967 8.49513L8.31448 8.25957C8.55004 8.21957 8.83448 8.01069 8.94115 7.79291L9.72337 6.22846C10.15 5.37957 10.8434 5.37957 11.2656 6.22846Z" fill="white"/></svg>
                                        4.2
                                    </span>
                                </div>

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
                                <p><span className="text-purple">124</span> Events Attended</p>
                                <Link href="" className="btn btn-following">View Profile</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <div className="img-raview-img position-relative">
                                    <Image src={Orgnaigation01} alt=""></Image>
                                    <span className="rating-review d-flex align-items-center gap-1">
                                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10.5" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(5.16406 4.66797)" fill="#DB8AE8"/><path d="M11.2656 6.22846L12.0478 7.79291C12.1545 8.01069 12.4389 8.21957 12.6789 8.25957L14.0967 8.49513C15.0034 8.64624 15.2167 9.30402 14.5634 9.95291L13.4611 11.0551C13.2745 11.2418 13.1723 11.6018 13.23 11.8596L13.5456 13.224C13.7945 14.304 13.2211 14.7218 12.2656 14.1574L10.9367 13.3707C10.6967 13.2285 10.3011 13.2285 10.0567 13.3707L8.72782 14.1574C7.7767 14.7218 7.19893 14.2996 7.44782 13.224L7.76337 11.8596C7.82115 11.6018 7.71893 11.2418 7.53226 11.0551L6.43004 9.95291C5.78115 9.30402 5.99004 8.64624 6.8967 8.49513L8.31448 8.25957C8.55004 8.21957 8.83448 8.01069 8.94115 7.79291L9.72337 6.22846C10.15 5.37957 10.8434 5.37957 11.2656 6.22846Z" fill="white"/></svg>
                                        4.2
                                    </span>
                                </div>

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
                                <p><span className="text-purple">124</span> Events Attended</p>
                                <Link href="" className="btn btn-following">View Profile</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <div className="img-raview-img position-relative">
                                    <Image src={Orgnaigation01} alt=""></Image>
                                    <span className="rating-review d-flex align-items-center gap-1">
                                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10.5" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(5.16406 4.66797)" fill="#DB8AE8"/><path d="M11.2656 6.22846L12.0478 7.79291C12.1545 8.01069 12.4389 8.21957 12.6789 8.25957L14.0967 8.49513C15.0034 8.64624 15.2167 9.30402 14.5634 9.95291L13.4611 11.0551C13.2745 11.2418 13.1723 11.6018 13.23 11.8596L13.5456 13.224C13.7945 14.304 13.2211 14.7218 12.2656 14.1574L10.9367 13.3707C10.6967 13.2285 10.3011 13.2285 10.0567 13.3707L8.72782 14.1574C7.7767 14.7218 7.19893 14.2996 7.44782 13.224L7.76337 11.8596C7.82115 11.6018 7.71893 11.2418 7.53226 11.0551L6.43004 9.95291C5.78115 9.30402 5.99004 8.64624 6.8967 8.49513L8.31448 8.25957C8.55004 8.21957 8.83448 8.01069 8.94115 7.79291L9.72337 6.22846C10.15 5.37957 10.8434 5.37957 11.2656 6.22846Z" fill="white"/></svg>
                                        4.2
                                    </span>
                                </div>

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
                                <p><span className="text-purple">124</span> Events Attended</p>
                                <Link href="" className="btn btn-following">View Profile</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <div className="img-raview-img position-relative">
                                    <Image src={Orgnaigation01} alt=""></Image>
                                    <span className="rating-review d-flex align-items-center gap-1">
                                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10.5" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(5.16406 4.66797)" fill="#DB8AE8"/><path d="M11.2656 6.22846L12.0478 7.79291C12.1545 8.01069 12.4389 8.21957 12.6789 8.25957L14.0967 8.49513C15.0034 8.64624 15.2167 9.30402 14.5634 9.95291L13.4611 11.0551C13.2745 11.2418 13.1723 11.6018 13.23 11.8596L13.5456 13.224C13.7945 14.304 13.2211 14.7218 12.2656 14.1574L10.9367 13.3707C10.6967 13.2285 10.3011 13.2285 10.0567 13.3707L8.72782 14.1574C7.7767 14.7218 7.19893 14.2996 7.44782 13.224L7.76337 11.8596C7.82115 11.6018 7.71893 11.2418 7.53226 11.0551L6.43004 9.95291C5.78115 9.30402 5.99004 8.64624 6.8967 8.49513L8.31448 8.25957C8.55004 8.21957 8.83448 8.01069 8.94115 7.79291L9.72337 6.22846C10.15 5.37957 10.8434 5.37957 11.2656 6.22846Z" fill="white"/></svg>
                                        4.2
                                    </span>
                                </div>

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
                                <p><span className="text-purple">124</span> Events Attended</p>
                                <Link href="" className="btn btn-following">View Profile</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <div className="img-raview-img position-relative">
                                    <Image src={Orgnaigation01} alt=""></Image>
                                    <span className="rating-review d-flex align-items-center gap-1">
                                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10.5" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(5.16406 4.66797)" fill="#DB8AE8"/><path d="M11.2656 6.22846L12.0478 7.79291C12.1545 8.01069 12.4389 8.21957 12.6789 8.25957L14.0967 8.49513C15.0034 8.64624 15.2167 9.30402 14.5634 9.95291L13.4611 11.0551C13.2745 11.2418 13.1723 11.6018 13.23 11.8596L13.5456 13.224C13.7945 14.304 13.2211 14.7218 12.2656 14.1574L10.9367 13.3707C10.6967 13.2285 10.3011 13.2285 10.0567 13.3707L8.72782 14.1574C7.7767 14.7218 7.19893 14.2996 7.44782 13.224L7.76337 11.8596C7.82115 11.6018 7.71893 11.2418 7.53226 11.0551L6.43004 9.95291C5.78115 9.30402 5.99004 8.64624 6.8967 8.49513L8.31448 8.25957C8.55004 8.21957 8.83448 8.01069 8.94115 7.79291L9.72337 6.22846C10.15 5.37957 10.8434 5.37957 11.2656 6.22846Z" fill="white"/></svg>
                                        4.2
                                    </span>
                                </div>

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
                                <p><span className="text-purple">124</span> Events Attended</p>
                                <Link href="" className="btn btn-following">View Profile</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <div className="img-raview-img position-relative">
                                    <Image src={Orgnaigation01} alt=""></Image>
                                    <span className="rating-review d-flex align-items-center gap-1">
                                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10.5" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(5.16406 4.66797)" fill="#DB8AE8"/><path d="M11.2656 6.22846L12.0478 7.79291C12.1545 8.01069 12.4389 8.21957 12.6789 8.25957L14.0967 8.49513C15.0034 8.64624 15.2167 9.30402 14.5634 9.95291L13.4611 11.0551C13.2745 11.2418 13.1723 11.6018 13.23 11.8596L13.5456 13.224C13.7945 14.304 13.2211 14.7218 12.2656 14.1574L10.9367 13.3707C10.6967 13.2285 10.3011 13.2285 10.0567 13.3707L8.72782 14.1574C7.7767 14.7218 7.19893 14.2996 7.44782 13.224L7.76337 11.8596C7.82115 11.6018 7.71893 11.2418 7.53226 11.0551L6.43004 9.95291C5.78115 9.30402 5.99004 8.64624 6.8967 8.49513L8.31448 8.25957C8.55004 8.21957 8.83448 8.01069 8.94115 7.79291L9.72337 6.22846C10.15 5.37957 10.8434 5.37957 11.2656 6.22846Z" fill="white"/></svg>
                                        4.2
                                    </span>
                                </div>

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
                                <p><span className="text-purple">124</span> Events Attended</p>
                                <Link href="" className="btn btn-following">View Profile</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <div className="img-raview-img position-relative">
                                    <Image src={Orgnaigation01} alt=""></Image>
                                    <span className="rating-review d-flex align-items-center gap-1">
                                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10.5" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(5.16406 4.66797)" fill="#DB8AE8"/><path d="M11.2656 6.22846L12.0478 7.79291C12.1545 8.01069 12.4389 8.21957 12.6789 8.25957L14.0967 8.49513C15.0034 8.64624 15.2167 9.30402 14.5634 9.95291L13.4611 11.0551C13.2745 11.2418 13.1723 11.6018 13.23 11.8596L13.5456 13.224C13.7945 14.304 13.2211 14.7218 12.2656 14.1574L10.9367 13.3707C10.6967 13.2285 10.3011 13.2285 10.0567 13.3707L8.72782 14.1574C7.7767 14.7218 7.19893 14.2996 7.44782 13.224L7.76337 11.8596C7.82115 11.6018 7.71893 11.2418 7.53226 11.0551L6.43004 9.95291C5.78115 9.30402 5.99004 8.64624 6.8967 8.49513L8.31448 8.25957C8.55004 8.21957 8.83448 8.01069 8.94115 7.79291L9.72337 6.22846C10.15 5.37957 10.8434 5.37957 11.2656 6.22846Z" fill="white"/></svg>
                                        4.2
                                    </span>
                                </div>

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
                                <p><span className="text-purple">124</span> Events Attended</p>
                                <Link href="" className="btn btn-following">View Profile</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6">
                    <div className='box-card organizers-card grid-card mb-4'>
                        <div className="card-box-items organizers-box">
                            <div className="imgbox">
                                <div className="img-raview-img position-relative">
                                    <Image src={Orgnaigation01} alt=""></Image>
                                    <span className="rating-review d-flex align-items-center gap-1">
                                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10.5" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(5.16406 4.66797)" fill="#DB8AE8"/><path d="M11.2656 6.22846L12.0478 7.79291C12.1545 8.01069 12.4389 8.21957 12.6789 8.25957L14.0967 8.49513C15.0034 8.64624 15.2167 9.30402 14.5634 9.95291L13.4611 11.0551C13.2745 11.2418 13.1723 11.6018 13.23 11.8596L13.5456 13.224C13.7945 14.304 13.2211 14.7218 12.2656 14.1574L10.9367 13.3707C10.6967 13.2285 10.3011 13.2285 10.0567 13.3707L8.72782 14.1574C7.7767 14.7218 7.19893 14.2996 7.44782 13.224L7.76337 11.8596C7.82115 11.6018 7.71893 11.2418 7.53226 11.0551L6.43004 9.95291C5.78115 9.30402 5.99004 8.64624 6.8967 8.49513L8.31448 8.25957C8.55004 8.21957 8.83448 8.01069 8.94115 7.79291L9.72337 6.22846C10.15 5.37957 10.8434 5.37957 11.2656 6.22846Z" fill="white"/></svg>
                                        4.2
                                    </span>
                                </div>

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
                                <p><span className="text-purple">124</span> Events Attended</p>
                                <Link href="" className="btn btn-following">View Profile</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bottom-add-button d-flex justify-content-end mt-3">
                <Link className="btn btn-primary btn-black black-btn " href="">Add Gateman</Link>
            </div>
        </div>
  )
}

export default Gateman