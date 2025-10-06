"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import ItemsBannerMainImg from '../../../../public/images/items-banner-main-img.png'
import PanCackeLarge from '../../../../public/images/pan-cacke-large.png'

import Link from 'next/link';

const SquchFoodDeliveryItemDetails = ({ show, handleClose }: any) => {
  return (
    <Modal show={show} onHide={handleClose} centered className="modal-filter items-details-modal gallery-modal-sec pt-4 fd-view-item-details-modal">
        <Modal.Header>
            <Button variant="close-btn" onClick={handleClose}>
                <Image src={CloseModal} alt="" />
            </Button>
        </Modal.Header>
        <Modal.Body className="gallery-modal-body">
            <div className='items-banner-img'>
                <Image src={PanCackeLarge} alt='' ></Image>
            </div>  
            <div className='items-details '>
                <div className='inner-items-details d-flex gap-md-4 gap-2'>
                    <div className='left-item-details'>
                        <span className='icons'>
                            <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="1.00629" y="0.478947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895"/><circle cx="7.5277" cy="6.99963" r="3.31579" fill="#20A66A"/></svg>
                        </span>
                        <h4>Pancake</h4>
                        <h5 className='d-flex align-items-center gap-2'>
                            ₵60.00
                            <span>
                                <svg className='d-block' width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M13.2202 10.7005L10.2002 13.7205C8.96023 14.9605 6.9469 14.9605 5.70023 13.7205L2.77357 10.7939C1.53357 9.55385 1.53357 7.54052 2.77357 6.29385L5.80023 3.28052C6.43357 2.64719 7.3069 2.30719 8.20023 2.35385L11.5336 2.51385C12.8669 2.57385 13.9269 3.63385 13.9936 4.96052L14.1536 8.29385C14.1936 9.19385 13.8536 10.0672 13.2202 10.7005Z" fill="#652669"/>
                                <path opacity="0.4" d="M9.66683 8.49935C8.74635 8.49935 8.00016 7.75316 8.00016 6.83268C8.00016 5.91221 8.74635 5.16602 9.66683 5.16602C10.5873 5.16602 11.3335 5.91221 11.3335 6.83268C11.3335 7.75316 10.5873 8.49935 9.66683 8.49935Z" fill="white" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
                                </svg>

                            </span>
                            <small>50% oFF</small>
                            <small className='light-text'> above  ₵249</small>
                        </h5>
                        <ul className='d-flex align-items-center gap-2'>
                            <li className='rating d-flex align-items-center gap-1'>
                                <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.3923 1.75501L8.2723 3.51501C8.3923 3.76001 8.7123 3.99501 8.9823 4.04001L10.5773 4.30501C11.5973 4.47501 11.8373 5.21501 11.1023 5.94501L9.8623 7.18501C9.6523 7.39501 9.5373 7.80001 9.6023 8.09001L9.9573 9.62501C10.2373 10.84 9.5923 11.31 8.5173 10.675L7.0223 9.79001C6.7523 9.63001 6.3073 9.63001 6.0323 9.79001L4.5373 10.675C3.4673 11.31 2.8173 10.835 3.0973 9.62501L3.4523 8.09001C3.5173 7.80001 3.4023 7.39501 3.1923 7.18501L1.9523 5.94501C1.2223 5.21501 1.4573 4.47501 2.4773 4.30501L4.0723 4.04001C4.3373 3.99501 4.6573 3.76001 4.7773 3.51501L5.6573 1.75501C6.1373 0.800007 6.9173 0.800007 7.3923 1.75501Z" fill="#DB8AE8"/></svg>
                                <span>4.2</span>
                            </li>
                            <li>(186)</li>
                        </ul>
                    </div>
                    <div className='right-items-details'>
                        {/* <Link href="" className='btn btn-border'>Book Table</Link> */}
                        <div className="product-lower-content">
                                <button className="btn add-btn">ADD</button>        
                                <p className="m-0">Customisable</p>
                        </div>
                    </div>
                </div>
                <div className='items-discription'>
                    <p>A delightful blend of marinated paneer cooked in a luscious, flavorful sauce, creating a rich and satisfying main course.</p>
                </div> 
            </div>    
        </Modal.Body>
    </Modal>
  )
}

export default SquchFoodDeliveryItemDetails