"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import EventsRecommended01 from "../../../../public/images/events-recommended-01.png"
import Dropdown from 'react-bootstrap/Dropdown';
import EventsDetails01 from "../../../../public/images/events-details-img-01.png"
import EventsDetails02 from "../../../../public/images/events-details-img-02.png"
import EventsDetails03 from "../../../../public/images/events-details-img-03.png"
import EventsDetails04 from "../../../../public/images/events-details-img-04.png"
const StoryDetails = () => {
        const [selected, setSelected] = useState('Nigeria');

  return (
    <div className='story-details-sec'>
        <div className='story-box'>
            <div className='top-box'>
                <div className='communities-list'>
                    <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
                        <div className='left-box d-flex align-items-center gap-2'>
                            <div className='img-box'>
                                <Image src={EventsRecommended01} alt="" />
                            </div>
                            <div className='text-box'>
                                <h6>Ann Korkowski</h6>
                                <ul className="listing-items-icons d-flex align-items-center gap-1 list-unstyled p-0 m-0">
                                    <li>The Event Company </li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li>40 mins ago</li>
                                </ul>
                            </div>
                        </div>
                        <div className="right-box">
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
            <div className="img-bottom-box w-100 m-0">
                <div className="img-box">
                    <Image src={EventsDetails01} className="img-box" alt=""></Image>
                </div>
                <div className="img-txet-up-box d-flex align-items-center justify-content-between gap-2">
                    <div className="left-card-box">
                        <h6>Are yo interested in this?</h6>
                        <p><span>2 friends</span><strong> plus </strong><span>54 others</span><strong> are interested in this.</strong></p>
                    </div>
                    <div className="right-card-box">
                        <Link className="like-btn" href="">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.48047 18.3505L10.5805 20.7505C10.9805 21.1505 11.8805 21.3505 12.4805 21.3505H16.2805C17.4805 21.3505 18.7805 20.4505 19.0805 19.2505L21.4805 11.9505C21.9805 10.5505 21.0805 9.35046 19.5805 9.35046H15.5805C14.9805 9.35046 14.4805 8.85046 14.5805 8.15046L15.0805 4.95046C15.2805 4.05046 14.6805 3.05046 13.7805 2.75046C12.9805 2.45046 11.9805 2.85046 11.5805 3.45046L7.48047 9.55046" stroke="#3D3D3D" stroke-width="1.5" stroke-miterlimit="10"/><path d="M2.38086 18.3504V8.55039C2.38086 7.15039 2.98086 6.65039 4.38086 6.65039H5.38086C6.78086 6.65039 7.38086 7.15039 7.38086 8.55039V18.3504C7.38086 19.7504 6.78086 20.2504 5.38086 20.2504H4.38086C2.98086 20.2504 2.38086 19.7504 2.38086 18.3504Z" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </Link>
                    </div>
                </div>
                <div className="text-details">
                    <ul className="d-flex align-items-center gap-3 list-unstyled p-0 m-0">
                        <li>
                            <Link href="" className="default-link d-flex align-items-center gap-1">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.516 17.3413C10.2327 17.4413 9.76602 17.4413 9.48268 17.3413C7.06602 16.5163 1.66602 13.0747 1.66602 7.24134C1.66602 4.66634 3.74102 2.58301 6.29935 2.58301C7.81602 2.58301 9.15768 3.31634 9.99935 4.44967C10.841 3.31634 12.191 2.58301 13.6993 2.58301C16.2577 2.58301 18.3327 4.66634 18.3327 7.24134C18.3327 13.0747 12.9327 16.5163 10.516 17.3413Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                <span>23.5k</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="default-link d-flex align-items-center gap-1">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.08268 15.8337H6.66602C3.33268 15.8337 1.66602 15.0003 1.66602 10.8337V6.66699C1.66602 3.33366 3.33268 1.66699 6.66602 1.66699H13.3327C16.666 1.66699 18.3327 3.33366 18.3327 6.66699V10.8337C18.3327 14.167 16.666 15.8337 13.3327 15.8337H12.916C12.6577 15.8337 12.4077 15.9587 12.2494 16.167L10.9994 17.8337C10.4494 18.567 9.54935 18.567 8.99935 17.8337L7.74935 16.167C7.61602 15.9837 7.30768 15.8337 7.08268 15.8337Z" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.83398 6.66699H14.1673" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.83398 10.833H10.834" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                <span>3.3k</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="default-link d-flex align-items-center gap-1">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.16641 5.2668L13.2414 2.90846C16.4164 1.85013 18.1414 3.58346 17.0914 6.75846L14.7331 13.8335C13.1497 18.5918 10.5497 18.5918 8.96641 13.8335L8.26641 11.7335L6.16641 11.0335C1.40807 9.45013 1.40807 6.85846 6.16641 5.2668Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.42578 11.3755L11.4091 8.38379" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                <span>104k</span>
                            </Link>
                        </li>
                    </ul>
                    <p>Lorem ipsum dolor sit amet consectetur. Vel porttitor condimentum risus sed mauris odio eget cursus. Felis posuere metus rhoncus purus mauris justo. Euismod cras sed varius placerat purus tristique volutpat tincidunt dignissim. Odio tristique a orci ullamcorper faucibus in tellus. Lacus ut interdum quam auctor maecenas arcu turpis massa. Sollicitudin nulla pellentesque bibendum laoreet purus. Varius nisl sit nec imperdiet luctus imperdiet. Sapien feugiat risus ac bibendum at arcu non. Iaculis sed neque dolor parturient nec. Sagittis sollicitudin sed blandit lobortis eu volutpat amet aenean diam. Ullamcorper est rhoncus sed tempus viverra leo aliquet sit risus.</p>
                </div>
                <hr />
            </div>
        </div>
        <div className='story-box'>
            <div className='top-box'>
                <div className='communities-list'>
                    <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
                        <div className='left-box d-flex align-items-center gap-2'>
                            <div className='img-box'>
                                <Image src={EventsRecommended01} alt="" />
                            </div>
                            <div className='text-box'>
                                <h6>Ann Korkowski</h6>
                                <ul className="listing-items-icons d-flex align-items-center gap-1 list-unstyled p-0 m-0">
                                    <li>The Event Company </li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li>40 mins ago</li>
                                </ul>
                            </div>
                        </div>
                        <div className="right-box">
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
            <div className="img-bottom-box w-100 m-0">
                <div className="img-box">
                    <Image src={EventsDetails02} className="img-box" alt=""></Image>
                </div>
                <div className="text-details">
                    <ul className="d-flex align-items-center gap-3 list-unstyled p-0 m-0">
                        <li>
                            <Link href="" className="default-link text-purple d-flex align-items-center gap-1">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.6992 3.08301C15.979 3.08301 17.8329 4.94007 17.833 7.24121C17.833 8.17845 17.6834 9.04339 17.4238 9.8457L17.4229 9.84863C16.8003 11.8186 15.5236 13.4098 14.1416 14.5977C12.7573 15.7874 11.2951 16.5481 10.3545 16.8682L10.3496 16.8701C10.2781 16.8953 10.1507 16.916 9.99902 16.916C9.84768 16.916 9.72094 16.8953 9.64941 16.8701L9.64355 16.8682L9.26758 16.7275C8.33882 16.3513 7.06865 15.6386 5.85742 14.5977C4.47532 13.4098 3.1987 11.8187 2.57617 9.84863L2.5752 9.8457L2.4834 9.54199C2.28086 8.8261 2.16602 8.0614 2.16602 7.24121C2.16609 4.94007 4.01999 3.08301 6.2998 3.08301C7.64305 3.08316 8.84698 3.73653 9.59863 4.74121L9.99902 5.27637L10.3994 4.74121C11.1511 3.73645 12.3558 3.08305 13.6992 3.08301Z" fill="#78297F" stroke="#78297F"/></svg>
                                <span>23.5k</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="default-link d-flex align-items-center gap-1">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.08268 15.8337H6.66602C3.33268 15.8337 1.66602 15.0003 1.66602 10.8337V6.66699C1.66602 3.33366 3.33268 1.66699 6.66602 1.66699H13.3327C16.666 1.66699 18.3327 3.33366 18.3327 6.66699V10.8337C18.3327 14.167 16.666 15.8337 13.3327 15.8337H12.916C12.6577 15.8337 12.4077 15.9587 12.2494 16.167L10.9994 17.8337C10.4494 18.567 9.54935 18.567 8.99935 17.8337L7.74935 16.167C7.61602 15.9837 7.30768 15.8337 7.08268 15.8337Z" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.83398 6.66699H14.1673" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.83398 10.833H10.834" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                <span>3.3k</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="default-link d-flex align-items-center gap-1">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.16641 5.2668L13.2414 2.90846C16.4164 1.85013 18.1414 3.58346 17.0914 6.75846L14.7331 13.8335C13.1497 18.5918 10.5497 18.5918 8.96641 13.8335L8.26641 11.7335L6.16641 11.0335C1.40807 9.45013 1.40807 6.85846 6.16641 5.2668Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.42578 11.3755L11.4091 8.38379" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                <span>104k</span>
                            </Link>
                        </li>
                    </ul>
                    <p>Lorem ipsum dolor sit amet consectetur. Vel porttitor condimentum risus sed mauris odio eget cursus. Felis posuere metus rhoncus purus mauris justo. Euismod cras sed varius placerat purus tristique volutpat tincidunt dignissim. Odio tristique a orci ullamcorper faucibus in tellus. Lacus ut interdum quam auctor maecenas arcu turpis massa. Sollicitudin nulla pellentesque bibendum laoreet purus. Varius nisl sit nec imperdiet luctus imperdiet. Sapien feugiat risus ac bibendum at arcu non. Iaculis sed neque dolor parturient nec. Sagittis sollicitudin sed blandit lobortis eu volutpat amet aenean diam. Ullamcorper est rhoncus sed tempus viverra leo aliquet sit risus.</p>
                </div>
                <hr />
            </div>
        </div>
        <div className='story-box'>
            <div className='top-box'>
                <div className='communities-list'>
                    <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
                        <div className='left-box d-flex align-items-center gap-2'>
                            <div className='img-box'>
                                <Image src={EventsRecommended01} alt="" />
                            </div>
                            <div className='text-box'>
                                <h6>Ann Korkowski</h6>
                                <ul className="listing-items-icons d-flex align-items-center gap-1 list-unstyled p-0 m-0">
                                    <li>The Event Company </li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li>40 mins ago</li>
                                </ul>
                            </div>
                        </div>
                        <div className="right-box">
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
            <div className="img-bottom-box w-100 m-0">
                <div className="img-box">
                    <Image src={EventsDetails03} className="img-box" alt=""></Image>
                </div>
                <div className="text-details">
                    <ul className="d-flex align-items-center gap-3 list-unstyled p-0 m-0">
                        <li>
                            <Link href="" className="default-link text-purple d-flex align-items-center gap-1">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.6992 3.08301C15.979 3.08301 17.8329 4.94007 17.833 7.24121C17.833 8.17845 17.6834 9.04339 17.4238 9.8457L17.4229 9.84863C16.8003 11.8186 15.5236 13.4098 14.1416 14.5977C12.7573 15.7874 11.2951 16.5481 10.3545 16.8682L10.3496 16.8701C10.2781 16.8953 10.1507 16.916 9.99902 16.916C9.84768 16.916 9.72094 16.8953 9.64941 16.8701L9.64355 16.8682L9.26758 16.7275C8.33882 16.3513 7.06865 15.6386 5.85742 14.5977C4.47532 13.4098 3.1987 11.8187 2.57617 9.84863L2.5752 9.8457L2.4834 9.54199C2.28086 8.8261 2.16602 8.0614 2.16602 7.24121C2.16609 4.94007 4.01999 3.08301 6.2998 3.08301C7.64305 3.08316 8.84698 3.73653 9.59863 4.74121L9.99902 5.27637L10.3994 4.74121C11.1511 3.73645 12.3558 3.08305 13.6992 3.08301Z" fill="#78297F" stroke="#78297F"/></svg>
                                <span>23.5k</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="default-link d-flex align-items-center gap-1">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.08268 15.8337H6.66602C3.33268 15.8337 1.66602 15.0003 1.66602 10.8337V6.66699C1.66602 3.33366 3.33268 1.66699 6.66602 1.66699H13.3327C16.666 1.66699 18.3327 3.33366 18.3327 6.66699V10.8337C18.3327 14.167 16.666 15.8337 13.3327 15.8337H12.916C12.6577 15.8337 12.4077 15.9587 12.2494 16.167L10.9994 17.8337C10.4494 18.567 9.54935 18.567 8.99935 17.8337L7.74935 16.167C7.61602 15.9837 7.30768 15.8337 7.08268 15.8337Z" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.83398 6.66699H14.1673" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.83398 10.833H10.834" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                <span>3.3k</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="default-link d-flex align-items-center gap-1">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.16641 5.2668L13.2414 2.90846C16.4164 1.85013 18.1414 3.58346 17.0914 6.75846L14.7331 13.8335C13.1497 18.5918 10.5497 18.5918 8.96641 13.8335L8.26641 11.7335L6.16641 11.0335C1.40807 9.45013 1.40807 6.85846 6.16641 5.2668Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.42578 11.3755L11.4091 8.38379" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                <span>104k</span>
                            </Link>
                        </li>
                    </ul>
                    <p>Lorem ipsum dolor sit amet consectetur. Vel porttitor condimentum risus sed mauris odio eget cursus. Felis posuere metus rhoncus purus mauris justo. Euismod cras sed varius placerat purus tristique volutpat tincidunt dignissim. Odio tristique a orci ullamcorper faucibus in tellus. Lacus ut interdum quam auctor maecenas arcu turpis massa. Sollicitudin nulla pellentesque bibendum laoreet purus. Varius nisl sit nec imperdiet luctus imperdiet. Sapien feugiat risus ac bibendum at arcu non. Iaculis sed neque dolor parturient nec. Sagittis sollicitudin sed blandit lobortis eu volutpat amet aenean diam. Ullamcorper est rhoncus sed tempus viverra leo aliquet sit risus.</p>
                </div>
                <hr />
            </div>
        </div>
        <div className='story-box'>
            <div className='top-box'>
                <div className='communities-list'>
                    <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
                        <div className='left-box d-flex align-items-center gap-2'>
                            <div className='img-box'>
                                <Image src={EventsRecommended01} alt="" />
                            </div>
                            <div className='text-box'>
                                <h6>Ann Korkowski</h6>
                                <ul className="listing-items-icons d-flex align-items-center gap-1 list-unstyled p-0 m-0">
                                    <li>The Event Company </li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li>40 mins ago</li>
                                </ul>
                            </div>
                        </div>
                        <div className="right-box">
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
            <div className="img-bottom-box w-100 m-0">
                <div className="img-box">
                    <Image src={EventsDetails04} className="img-box" alt=""></Image>
                </div>
                <div className="psot-upload-box">
                                        <div className="content-box">
                                            <div className="content-box-inner-box box-card">
                                                <p className="text-left w-100 p-0">What is the largest country in Africa by land area?</p>
                                                <div className="progreesbar-country d-flex align-items-center gap-2 flex-wrap list-unstyled m-0 p-0">
                                                    <div className="country-box country-active">
                                                        <div className="progress" style={{ height: '20px' }}>
                                                            <div className="progress-bar bg-primary" role="progressbar" style={{ width: '80%' }} aria-valuenow={80} aria-valuemin={0}  aria-valuemax={100}>
                                                                80%
                                                            </div>
                                                        </div>
                                                        <div className="text-country">Nigeria</div>
                                                    </div>
                                                    <div className="country-box">
                                                        <div className="progress d-none" style={{ height: '20px' }}>
                                                            <div className="progress-bar bg-success" role="progressbar" style={{ width: '50%' }} aria-valuenow={50} aria-valuemin={0} aria-valuemax={100}>
                                                                50%
                                                            </div>
                                                        </div>
                                                        <div className="text-country">South Africa</div>
                                                    </div>
                                                    <div className="country-box">
                                                        <div className="progress d-none" style={{ height: '20px' }}>
                                                            <div className="progress-bar bg-success" role="progressbar" style={{ width: '30%' }} aria-valuenow={30} aria-valuemin={0} aria-valuemax={100}>
                                                                30%
                                                            </div>
                                                        </div>
                                                        <div className="text-country">Algeria</div>
                                                    </div>
                                                    <div className="country-box">
                                                        <div className="progress d-none" style={{ height: '20px' }}>
                                                            <div className="progress-bar bg-success" role="progressbar" style={{ width: '10%' }} aria-valuenow={10} aria-valuemin={0} aria-valuemax={100}>
                                                                10%
                                                            </div>
                                                        </div>
                                                        <div className="text-country">Egypt</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                <div className="text-details">
                    <ul className="d-flex align-items-center gap-3 list-unstyled p-0 m-0">
                        <li>
                            <Link href="" className="default-link text-purple d-flex align-items-center gap-1">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.6992 3.08301C15.979 3.08301 17.8329 4.94007 17.833 7.24121C17.833 8.17845 17.6834 9.04339 17.4238 9.8457L17.4229 9.84863C16.8003 11.8186 15.5236 13.4098 14.1416 14.5977C12.7573 15.7874 11.2951 16.5481 10.3545 16.8682L10.3496 16.8701C10.2781 16.8953 10.1507 16.916 9.99902 16.916C9.84768 16.916 9.72094 16.8953 9.64941 16.8701L9.64355 16.8682L9.26758 16.7275C8.33882 16.3513 7.06865 15.6386 5.85742 14.5977C4.47532 13.4098 3.1987 11.8187 2.57617 9.84863L2.5752 9.8457L2.4834 9.54199C2.28086 8.8261 2.16602 8.0614 2.16602 7.24121C2.16609 4.94007 4.01999 3.08301 6.2998 3.08301C7.64305 3.08316 8.84698 3.73653 9.59863 4.74121L9.99902 5.27637L10.3994 4.74121C11.1511 3.73645 12.3558 3.08305 13.6992 3.08301Z" fill="#78297F" stroke="#78297F"/></svg>
                                <span>23.5k</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="default-link d-flex align-items-center gap-1">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.08268 15.8337H6.66602C3.33268 15.8337 1.66602 15.0003 1.66602 10.8337V6.66699C1.66602 3.33366 3.33268 1.66699 6.66602 1.66699H13.3327C16.666 1.66699 18.3327 3.33366 18.3327 6.66699V10.8337C18.3327 14.167 16.666 15.8337 13.3327 15.8337H12.916C12.6577 15.8337 12.4077 15.9587 12.2494 16.167L10.9994 17.8337C10.4494 18.567 9.54935 18.567 8.99935 17.8337L7.74935 16.167C7.61602 15.9837 7.30768 15.8337 7.08268 15.8337Z" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.83398 6.66699H14.1673" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.83398 10.833H10.834" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                <span>3.3k</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="default-link d-flex align-items-center gap-1">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.16641 5.2668L13.2414 2.90846C16.4164 1.85013 18.1414 3.58346 17.0914 6.75846L14.7331 13.8335C13.1497 18.5918 10.5497 18.5918 8.96641 13.8335L8.26641 11.7335L6.16641 11.0335C1.40807 9.45013 1.40807 6.85846 6.16641 5.2668Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.42578 11.3755L11.4091 8.38379" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                <span>104k</span>
                            </Link>
                        </li>
                    </ul>
                    <p>Lorem ipsum dolor sit amet consectetur. Vel porttitor condimentum risus sed mauris odio eget cursus. Felis posuere metus rhoncus purus mauris justo. Euismod cras sed varius placerat purus tristique volutpat tincidunt dignissim. Odio tristique a orci ullamcorper faucibus in tellus. Lacus ut interdum quam auctor maecenas arcu turpis massa. Sollicitudin nulla pellentesque bibendum laoreet purus. Varius nisl sit nec imperdiet luctus imperdiet. Sapien feugiat risus ac bibendum at arcu non. Iaculis sed neque dolor parturient nec. Sagittis sollicitudin sed blandit lobortis eu volutpat amet aenean diam. Ullamcorper est rhoncus sed tempus viverra leo aliquet sit risus.</p>
                </div>
                <hr />
            </div>
        </div>
    </div>
  )
}

export default StoryDetails