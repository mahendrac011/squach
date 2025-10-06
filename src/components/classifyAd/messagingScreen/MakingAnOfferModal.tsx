"use client";

import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';

const MakingAnOfferModal  = ({ show, handleClose }: any) => {
  return (
    <Modal show={show} onHide={handleClose} centered className=" common-modal-sec w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner">
          <div className='d-flex align-items-center gap-2 p-24 pb-0'>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21.6727 20.3635C23.8952 20.3635 25.6969 19.6906 25.6969 18.8605C25.6969 18.0304 23.8952 17.3574 21.6727 17.3574C19.4502 17.3574 17.6484 18.0304 17.6484 18.8605C17.6484 19.6906 19.4502 20.3635 21.6727 20.3635Z" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M25.6969 18.8604V26.0846C25.6969 26.9088 23.903 27.5876 21.6727 27.5876C19.4424 27.5876 17.6484 26.9088 17.6484 26.0846V18.8604C17.6484 19.6846 19.4424 20.3634 21.6727 20.3634C23.903 20.3634 25.6969 19.6846 25.6969 18.8604Z" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M31.0286 21.2848C31.0286 22.109 29.2347 22.7878 27.0044 22.7878C26.5196 22.7878 26.0832 22.7393 25.6953 22.6908V19.8787C26.1317 19.8302 26.568 19.7817 27.0044 19.7817C29.2347 19.7817 31.0286 20.4605 31.0286 21.2848Z" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M31.0268 21.2847V26.0847C31.0268 26.9089 29.2329 27.5877 27.0026 27.5877C25.9844 27.5877 25.0632 27.4422 24.3359 27.1998C25.1602 26.9089 25.6935 26.521 25.6935 26.0847V22.6907C26.1299 22.7392 26.5662 22.7877 27.0026 22.7877C29.2329 22.7877 31.0268 22.1089 31.0268 21.2847Z" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M25.6969 21.2847C25.6969 22.1089 23.903 22.7877 21.6727 22.7877C19.4424 22.7877 17.6484 22.1089 17.6484 21.2847" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M25.6969 23.709C25.6969 24.5332 23.903 25.212 21.6727 25.212C19.4424 25.212 17.6484 24.5332 17.6484 23.709" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M31.027 23.709C31.027 24.5332 29.2331 25.212 27.0028 25.212C26.5664 25.212 26.1786 25.1635 25.7422 25.1635" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M25.6969 18.8605C25.6969 18.0362 23.903 17.3574 21.6727 17.3574C19.4424 17.3574 17.6484 18.0362 17.6484 18.8605V26.0847C17.6484 26.9089 19.4424 27.5877 21.6727 27.5877C22.6909 27.5877 23.6121 27.4423 24.3393 27.1998C25.0666 27.4423 25.9878 27.5877 27.006 27.5877C29.2363 27.5877 31.0303 26.9089 31.0303 26.0847V21.2847C31.0303 20.4605 29.2363 19.7817 27.006 19.7817C26.5696 19.7817 26.1333 19.8301 25.6969 19.8786V18.8605ZM25.6969 18.8605C25.6969 19.0544 25.6 19.1998 25.4545 19.3938C25.6 19.2483 25.6969 19.0544 25.6969 18.8605Z" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M31.027 23.709C31.027 24.5332 29.2331 25.212 27.0028 25.212C26.5664 25.212 26.1786 25.1635 25.7422 25.1635" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.2112 15.0787L18.8597 15.9999L11.1021 20.509L10.9081 20.6059L10.6657 20.5575L1.21117 15.0787L0.96875 14.9332L8.92027 10.3271L10.5688 11.2484L17.2112 15.0787Z" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M29.0395 10.1333L22.4456 13.9636L20.8456 12.9939L14.2032 9.16362L12.5547 8.24241L15.1729 6.73938L18.9062 4.50908L19.1001 4.41211L19.2941 4.55756L28.7486 10.0364L29.0395 10.1333Z" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.2117 15.0787L11.2966 18.5211C11.0057 18.3757 10.6663 18.3757 10.3754 18.5211L5.1875 15.5151C5.62386 15.2726 5.62386 14.6423 5.1875 14.3999L10.5693 11.2969L17.2117 15.0787Z" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M24.7243 10.7151L20.8455 12.9939L14.2031 9.16359L18.7122 6.54541C19.0031 6.69086 19.3425 6.69086 19.6334 6.54541L24.7243 9.50299C24.288 9.7939 24.288 10.4727 24.7243 10.7151Z" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M22.4491 13.9639L19.9764 15.4184L18.8613 16.0487L17.2128 15.079L10.5704 11.2487L8.92188 10.3275L12.5582 8.24268L14.1582 9.16389L20.8491 12.9942L22.4491 13.9639Z" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.4081 8.92131C19.8748 8.6304 19.002 8.6304 18.5172 8.92131C17.9839 9.21222 17.9839 9.74555 18.5172 10.0365C19.0505 10.3274 19.9232 10.3274 20.4081 10.0365C20.9414 9.69707 20.9414 9.21222 20.4081 8.92131Z" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.3925 14.3515C10.8591 14.0606 9.98641 14.0606 9.50156 14.3515C8.96823 14.6424 8.96823 15.1757 9.50156 15.4666C10.0349 15.7575 10.9076 15.7575 11.3925 15.4666C11.8773 15.1757 11.9258 14.6424 11.3925 14.3515Z" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.96875 14.9331V17.2604V17.3089L10.8597 23.0301L16.096 19.9755" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M23.1797 15.903L29.0464 12.5091V12.4121V10.1333" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.96875 17.2607V17.3092V19.588L10.8597 25.3092L16.1445 22.2547" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M25.7422 16.6788L29.0392 14.7879V12.5091V12.4121" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.96875 19.5396V21.8668L10.8597 27.588L16.193 24.5335" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M29.0426 14.6909V17.0667L27.0547 18.2303" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.8594 16.2907V16.0482L22.4473 13.9634V15.9513" stroke="#262626" stroke-width="0.666667" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <h5 className='m-0'>Make offer</h5>
          </div>
          <hr className='light-grey-border'/>
          <div className='madal-offer-sec mb-2 p-24 pt-0'>
            <div className='modal-content-offer'>
              <Form>
                <Form.Group className="d-flex align-items-center gap-2" controlId="exampleForm.ControlInput1">
                  <Form.Label>₦</Form.Label>
                  <Form.Control type="email" placeholder="1500" />
                </Form.Group>
              </Form>
            </div>
          </div>
        </div>
      </Modal.Body>
        <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0">
          <div className='p-24 w-100 pt-0'>
            <Button type='button' className='btn btn-primary w-100'> Send Request </Button>
          </div>
        </Modal.Footer>
    </Modal>
  )
}

export default MakingAnOfferModal