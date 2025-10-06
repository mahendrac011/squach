"use client";
import Image from "next/image";
import Dropdown from 'react-bootstrap/Dropdown';
import EventsRecommended01 from "../../../../public/images/events-recommended-01.png"
import gallery1 from "../../../../public/images/events-btn-gallery.png"
import EventsDisc from "../../../../public/images/events-disc.png"
import Link from "next/link";

const RightTabsDetails = () => {

  return (
    <div className='post-preview-sec'>
        <div className='inner-post-review'>
            <div className="top-preview-box">
                <p>Post Preview</p>
            </div>
            <div className='post-review box-card'>
                <div className='post-review-box'>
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
                    <div className="psot-upload-box">
                        <div className="img-gallery-upload-box">
                            <div className="inner-img-box d-flex flex-wrap">
                                <div className="left-img-box">
                                    <Image src={gallery1} alt="" />
                                </div>
                                <div className="right-img-box d-flex flex-wrap">
                                    <div className="top-img">
                                        <Image src={gallery1} alt="" />
                                    </div>
                                    <div className="bottom-img position-relative">
                                        <Image src={gallery1} alt="" />
                                        <Link href="" className="link-bottom-blur"><span>+5 More</span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="content-box">
                            <div className="content-box-inner-box box-card">
                                <p className="text-center w-100 p-0">What is the largest country in Africa by land area?</p>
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
                    <div className="bottom-post-details">
                        <ul className="d-flex align-items-center gap-2 list-unstyled p-0 m-0">
                            <li>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.518 17.3418C10.2346 17.4418 9.76797 17.4418 9.48464 17.3418C7.06797 16.5168 1.66797 13.0752 1.66797 7.24183C1.66797 4.66683 3.74297 2.5835 6.3013 2.5835C7.81797 2.5835 9.15964 3.31683 10.0013 4.45016C10.843 3.31683 12.193 2.5835 13.7013 2.5835C16.2596 2.5835 18.3346 4.66683 18.3346 7.24183C18.3346 13.0752 12.9346 16.5168 10.518 17.3418Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </li>
                            <li>--</li>
                            <li>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.08464 15.8332H6.66797C3.33464 15.8332 1.66797 14.9998 1.66797 10.8332V6.6665C1.66797 3.33317 3.33464 1.6665 6.66797 1.6665H13.3346C16.668 1.6665 18.3346 3.33317 18.3346 6.6665V10.8332C18.3346 14.1665 16.668 15.8332 13.3346 15.8332H12.918C12.6596 15.8332 12.4096 15.9582 12.2513 16.1665L11.0013 17.8332C10.4513 18.5665 9.5513 18.5665 9.0013 17.8332L7.7513 16.1665C7.61797 15.9832 7.30964 15.8332 7.08464 15.8332Z" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.83203 6.6665H14.1654" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.83203 10.8335H10.832" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </li>
                            <li>--</li>
                            <li>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.16641 5.2668L13.2414 2.90846C16.4164 1.85013 18.1414 3.58346 17.0914 6.75846L14.7331 13.8335C13.1497 18.5918 10.5497 18.5918 8.96641 13.8335L8.26641 11.7335L6.16641 11.0335C1.40807 9.45013 1.40807 6.85846 6.16641 5.2668Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.42578 11.375L11.4091 8.3833" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </li>
                            <li>--</li>
                        </ul>
                        <p className="m-0"><span className="d-block w-100 pt-3">🎉 Party Schedule is Live! 🕺💃</span> Get ready to dance, vibe, and make memories — check out the full lineup and plan your night of fun! Let’s make it unforgettable! ✨🎶</p>
                        <Link href="" className="link-purple-text">https://www.google.com/maps/resort</Link>
                        <div className="listing-box-thread mt-4">
                            <ul className="d-flex list-unstyled flex-wrap gap-2 align-items-center m-0 p-0">
                                <li className="card-grey-btn d-flex align-items-center gap-2">
                                    <Image src={EventsDisc} alt="" />
                                    <span className="d-block text">Mia</span>
                                </li>
                                <li className="card-grey-btn d-flex align-items-center gap-2">
                                    <Image src={EventsDisc} alt="" />
                                    <span className="d-block text">Mia</span>
                                </li>
                                <li className="card-grey-btn d-flex align-items-center gap-2">
                                    <Image src={EventsDisc} alt="" />
                                    <span className="d-block text">Mia</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="bottom-preview-sec d-flex align-items-center gap-2 justify-content-md-between justify-content-center flex-md-nowrap flex-wrap pt-5">
            <div className="left-preview-box text-md-start text-center w-100">
                <h6 className="m-0 p-0">Sharing with Public <span className="d-block w-100">(everyone in the community can see the thread)</span></h6>
            </div>
            <div className="right-preview-box min-w-320 pt-md-0 pt-3 w-100">
                <ul className="d-flex align-items-center gap-2 list-unstyled m-0 p-0 justify-content-md-end justify-content-center">
                    <li>
                        <Link href="" className="btn btn-white btn-white-box">Save to Draft</Link>
                    </li>
                    <li>
                        <Link href="" className="btn btn-primary">Publish Thread</Link>
                    </li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default RightTabsDetails