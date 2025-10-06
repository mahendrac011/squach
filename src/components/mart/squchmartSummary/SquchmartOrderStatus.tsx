"use client";
import Link from 'next/link'
import Image from "next/image";
import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import Accordion from 'react-bootstrap/Accordion';

import SummaryImg from '../../../../public/images/Summary-img.png'
import ModalAddCustomerReviews from './ModalAddCustomerReviews';

// import DeliveryMart from '../../../../public/images/delivery-partner-mart.png'
// import CouponsOffers from './CouponsOffers';
// import BillingSummery from './BillingSummery';
// import SquchmartConfirmError from './SquchmartConfirmError';



const SquchmartOrderStatus = () => {
     const [showAddCustomerReviews, setAddCustomerReviews] = useState(false);
  return (
    <div className='squchmart-sec bg-white rounded-radius booking-summary-cart-sec'>
        <div className='squchmart-box'>
                <div className='booking-summary-box bg-white rounded-radius'>
                    <div className='top-active-box d-flex align-items-center gap-2'>
                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.5262 3.26068L11.4795 5.78735C11.4729 6.13401 11.6929 6.59401 11.9729 6.80068L13.6262 8.05401C14.6862 8.85401 14.5129 9.83401 13.2462 10.234L11.0929 10.9073C10.7329 11.0207 10.3529 11.414 10.2595 11.7807L9.7462 13.7407C9.33953 15.2873 8.3262 15.4407 7.4862 14.0807L6.31286 12.1807C6.09953 11.834 5.59286 11.574 5.19286 11.594L2.9662 11.7073C1.37286 11.7873 0.919529 10.8673 1.95953 9.65401L3.27953 8.12068C3.5262 7.83401 3.63953 7.30068 3.5262 6.94068L2.8462 4.78068C2.45286 3.51401 3.15953 2.81401 4.41953 3.22735L6.3862 3.87401C6.71953 3.98068 7.21953 3.90735 7.49953 3.70068L9.55286 2.22068C10.6662 1.42735 11.5529 1.89401 11.5262 3.26068Z" fill="#20A66A"/><path d="M14.2935 14.1474L12.2735 12.1274C12.0802 11.9341 11.7602 11.9341 11.5669 12.1274C11.3735 12.3208 11.3735 12.6408 11.5669 12.8341L13.5869 14.8541C13.6869 14.9541 13.8135 15.0008 13.9402 15.0008C14.0669 15.0008 14.1935 14.9541 14.2935 14.8541C14.4869 14.6608 14.4869 14.3408 14.2935 14.1474Z" fill="#20A66A"/></svg>
                       <b> ₵100 saved!</b> on this order!
                    </div>
                    <div className='biggie-mart-sec'>
                        <div className='top-biggie-mart d-flex flex-wrap align-items-center justify-content-between gap-2'>
                            <div className='left-biggie-mart'>
                                <h2>Biggie Mart</h2>
                                <p>21 Dr Isert St, Accra, Ghana</p>
                            </div>
                            <div className='right-biggie-mart'>
                                <ul className='d-flex flex-wrap align-items-center justify-content-center gap-2'>
                                    <li>
                                        <Link className='btn btn-light-grey d-flex align-items-center justify-content-center gap-1' href="">
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="20" rx="10" stroke="#F6F6F6"/><path d="M17.7612 14.9317C17.7612 15.2122 17.6989 15.5005 17.5664 15.7811C17.434 16.0616 17.2625 16.3265 17.0366 16.5759C16.6547 16.9966 16.234 17.3005 15.7586 17.4953C15.2911 17.6902 14.7846 17.7914 14.2392 17.7914C13.4444 17.7914 12.595 17.6044 11.6989 17.2226C10.8028 16.8408 9.90669 16.3265 9.01838 15.6798C8.12227 15.0252 7.27292 14.3005 6.46253 13.4979C5.65994 12.6876 4.93526 11.8382 4.28851 10.9499C3.64955 10.0616 3.13526 9.17327 2.76123 8.29275C2.38721 7.40443 2.2002 6.55508 2.2002 5.74469C2.2002 5.21482 2.2937 4.70833 2.48071 4.2408C2.66773 3.76547 2.96383 3.32911 3.37682 2.9395C3.87552 2.44859 4.42097 2.20703 4.9976 2.20703C5.21578 2.20703 5.43396 2.25378 5.62877 2.34729C5.83136 2.4408 6.01059 2.58106 6.15085 2.78365L7.95864 5.33171C8.0989 5.52651 8.2002 5.70573 8.27033 5.87716C8.34046 6.0408 8.37942 6.20443 8.37942 6.35249C8.37942 6.5395 8.32487 6.72651 8.21578 6.90573C8.11448 7.08495 7.96643 7.27197 7.77942 7.45898L7.18721 8.07456C7.10149 8.16028 7.06253 8.26158 7.06253 8.38625C7.06253 8.44859 7.07033 8.50314 7.08591 8.56547C7.10929 8.62781 7.13266 8.67456 7.14825 8.72132C7.28851 8.97846 7.53007 9.31353 7.87292 9.71872C8.22357 10.1239 8.5976 10.5369 9.00279 10.9499C9.42357 11.3629 9.82877 11.7447 10.2418 12.0953C10.6469 12.4382 10.982 12.672 11.2469 12.8122C11.2859 12.8278 11.3327 12.8512 11.3872 12.8746C11.4495 12.8979 11.5119 12.9057 11.582 12.9057C11.7145 12.9057 11.8158 12.859 11.9015 12.7733L12.4937 12.1889C12.6885 11.994 12.8755 11.846 13.0547 11.7525C13.234 11.6434 13.4132 11.5889 13.608 11.5889C13.756 11.5889 13.9119 11.62 14.0833 11.6901C14.2547 11.7603 14.434 11.8616 14.6288 11.994L17.208 13.8252C17.4106 13.9655 17.5508 14.1291 17.6366 14.3239C17.7145 14.5187 17.7612 14.7135 17.7612 14.9317Z" stroke="#262626" strokeWidth="1.4026" strokeMiterlimit="10"/></svg>
                                            Call hotel
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className='btn btn-light-grey d-flex align-items-center justify-content-center gap-1' href="">
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.66699 18.5998C6.43366 18.5998 6.19198 18.5415 5.97531 18.4249C5.50031 18.1749 5.20866 17.6748 5.20866 17.1415V15.9582C2.69199 15.6999 1.04199 13.8498 1.04199 11.1998V6.19987C1.04199 3.3332 2.96699 1.4082 5.83366 1.4082H14.167C17.0337 1.4082 18.9587 3.3332 18.9587 6.19987V11.1998C18.9587 14.0665 17.0337 15.9915 14.167 15.9915H11.0253L7.4753 18.3582C7.23363 18.5166 6.95033 18.5998 6.66699 18.5998ZM5.83366 2.64986C3.68366 2.64986 2.29199 4.04153 2.29199 6.19153V11.1916C2.29199 13.3416 3.68366 14.7332 5.83366 14.7332C6.17533 14.7332 6.45866 15.0166 6.45866 15.3582V17.1332C6.45866 17.2416 6.52533 17.2916 6.567 17.3166C6.60866 17.3416 6.692 17.3666 6.78367 17.3082L10.492 14.8416C10.592 14.7749 10.717 14.7332 10.842 14.7332H14.1753C16.3253 14.7332 17.717 13.3416 17.717 11.1916V6.19153C17.717 4.04153 16.3253 2.64986 14.1753 2.64986H5.83366Z" fill="#262626"/><path d="M9.99952 10.0918C9.65786 10.0918 9.37452 9.80846 9.37452 9.4668V9.29183C9.37452 8.32516 10.0828 7.85015 10.3495 7.66682C10.6578 7.45849 10.7578 7.31683 10.7578 7.10016C10.7578 6.68349 10.4162 6.3418 9.99952 6.3418C9.58286 6.3418 9.24121 6.68349 9.24121 7.10016C9.24121 7.44183 8.95788 7.72516 8.61621 7.72516C8.27454 7.72516 7.99121 7.44183 7.99121 7.10016C7.99121 5.99183 8.89119 5.0918 9.99952 5.0918C11.1079 5.0918 12.0078 5.99183 12.0078 7.10016C12.0078 8.05016 11.3079 8.52514 11.0495 8.70014C10.7245 8.91681 10.6245 9.0585 10.6245 9.29183V9.4668C10.6245 9.8168 10.3412 10.0918 9.99952 10.0918Z" fill="#262626"/><path d="M10 12.166C9.65 12.166 9.375 11.8827 9.375 11.541C9.375 11.1993 9.65833 10.916 10 10.916C10.3417 10.916 10.625 11.1993 10.625 11.541C10.625 11.8827 10.35 12.166 10 12.166Z" fill="#262626"/></svg>
                                            Need help
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className='biggie-mart-bottom-details'>
                            <div className='biggie-mart-box d-flex justify-content-between align-items-end'>
                                <div className='biffie-left-mart'>
                                    <h5>Order date</h5>
                                    <p>wed, 07 Jan 2025</p>
                                </div>
                                <h6>07:00 PM onwards</h6>
                            </div>
                            <div className='biggie-mart-box d-flex justify-content-between  align-items-end'>
                                <div className='biffie-left-mart'>
                                    <h5>Delivery Address</h5>
                                    <p>21 Dr Isert St, Accra, Ghana</p>
                                </div>
                            </div>
                            <div className='biggie-mart-box d-flex justify-content-between  align-items-end'>
                                <div className='biffie-left-mart'>
                                    <h5>Booking id</h5>
                                    <p>F90215216</p>
                                </div>
                                <Link href="" className='copy-btn'>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 9.667C7 8.95967 7.28099 8.28131 7.78115 7.78115C8.28131 7.28099 8.95967 7 9.667 7H18.333C18.6832 7 19.03 7.06898 19.3536 7.20301C19.6772 7.33704 19.9712 7.53349 20.2189 7.78115C20.4665 8.0288 20.663 8.32281 20.797 8.64638C20.931 8.96996 21 9.31676 21 9.667V18.333C21 18.6832 20.931 19.03 20.797 19.3536C20.663 19.6772 20.4665 19.9712 20.2189 20.2189C19.9712 20.4665 19.6772 20.663 19.3536 20.797C19.03 20.931 18.6832 21 18.333 21H9.667C9.31676 21 8.96996 20.931 8.64638 20.797C8.32281 20.663 8.0288 20.4665 7.78115 20.2189C7.53349 19.9712 7.33704 19.6772 7.20301 19.3536C7.06898 19.03 7 18.6832 7 18.333V9.667Z" stroke="#6D6D6D" strokeLinecap="round" strokeLinejoin="round"/><path d="M4.012 16.737C3.705 16.5626 3.44965 16.31 3.2719 16.0049C3.09415 15.6998 3.00034 15.3531 3 15V5C3 3.9 3.9 3 5 3H15C15.75 3 16.158 3.385 16.5 4" stroke="#6D6D6D" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className='track-your-order-box d-flex flex-wrap align-items-center justify-content-between gap-2'>
                        <div className='left-track'>
                            <span>Delivered Time</span>
                            <h6>19:55</h6>
                        </div>
                        {/* <div className='right-track'>
                            <Link href="" className='btn btn-border-box'>track your order</Link>
                        </div> */}
                    </div>
                    <div className='accordion-bigger-mart squchmartorder-accor'>
                        <Accordion defaultActiveKey="0">
                            <Accordion.Item eventKey="0">
                                <Accordion.Header>
                                    <div className='txet-icons-left-box d-flex align-items-center gap-2'>
                                        <div className='img-icons'>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="#23B674" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M7.75 11.9999L10.58 14.8299L16.25 9.16992" stroke="#23B674" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                        </div>
                                        <div className='text-box'>
                                            <h5>Delivered your order</h5>
                                        </div>
                                    </div>
                                </Accordion.Header>
                                <Accordion.Body>
                                   <div className='Summary-img-Box'>
                                        <Image src={SummaryImg} alt=''/>
                                        <Link href="" onClick={() => setAddCustomerReviews(true)}  className='btn btn-border share-review d-flex align-items-center gap-2'>
                                            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 6.94141L13.934 9.71866L17 10.1642L14.75 12.1914L15.5 15.1914L12.5 13.5039L9.5 15.1914L10.25 12.1914L8 10.1642L11.15 9.71866L12.5 6.94141Z" fill="#652669"/><path d="M13.802 23.4414L12.5 22.6914L15.5 17.4414H20C20.1971 17.4417 20.3923 17.4031 20.5744 17.3278C20.7565 17.2526 20.922 17.1421 21.0613 17.0027C21.2007 16.8634 21.3111 16.6979 21.3864 16.5158C21.4617 16.3337 21.5003 16.1385 21.5 15.9414V6.94141C21.5003 6.74434 21.4617 6.54915 21.3864 6.36703C21.3111 6.18491 21.2007 6.01943 21.0613 5.88009C20.922 5.74074 20.7565 5.63026 20.5744 5.55498C20.3923 5.47971 20.1971 5.44111 20 5.44141H5C4.80293 5.44111 4.60775 5.47971 4.42562 5.55498C4.2435 5.63026 4.07803 5.74074 3.93868 5.88009C3.79933 6.01943 3.68885 6.18491 3.61358 6.36703C3.5383 6.54915 3.4997 6.74434 3.5 6.94141V15.9414C3.4997 16.1385 3.5383 16.3337 3.61358 16.5158C3.68885 16.6979 3.79933 16.8634 3.93868 17.0027C4.07803 17.1421 4.2435 17.2526 4.42562 17.3278C4.60775 17.4031 4.80293 17.4417 5 17.4414H11.75V18.9414H5C4.20435 18.9414 3.44129 18.6253 2.87868 18.0627C2.31607 17.5001 2 16.7371 2 15.9414V6.94141C2 6.14576 2.31607 5.38269 2.87868 4.82009C3.44129 4.25748 4.20435 3.94141 5 3.94141H20C20.7956 3.94141 21.5587 4.25748 22.1213 4.82009C22.6839 5.38269 23 6.14576 23 6.94141V15.9414C23 16.7371 22.6839 17.5001 22.1213 18.0627C21.5587 18.6253 20.7956 18.9414 20 18.9414H16.3738L13.802 23.4414Z" fill="#652669"/></svg>
                                            <span>share your review</span>
                                        </Link>
                                   </div>

                                </Accordion.Body>
                            </Accordion.Item>
                        </Accordion>    
                    </div>
                </div>
        </div>
        <ModalAddCustomerReviews show={showAddCustomerReviews} handleClose={() => setAddCustomerReviews(false)}/>
    </div>
  )
}

export default SquchmartOrderStatus