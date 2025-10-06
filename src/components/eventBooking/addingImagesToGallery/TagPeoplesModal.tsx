"use client";
import React from 'react';
import Image from "next/image";
import Link from 'next/link';
import { Modal, Button, Form } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";
import ImgSearch1 from '../../../../public/images/driver-img.jpg'
import ImgSearch2 from '../../../../public/images/event-top-orgnaigation06.png'
import ImgSearch3 from '../../../../public/images/event-top-orgnaigation04.png'

const TagPeoplesModal = ({ show, handleClose }: any) => {

  return (
    <>
    <Modal show={show} onHide={handleClose} centered className="send-request-massage common-modal-sec w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner">
          <h2>Tag Peoples to Thread</h2>
          <Form className="mt-4">
            <div className="mb-3">
                <div className='set-search-location position-relative'>
                    <Button type='button' className='btn-search p-0 m-0 bg-transparent border-0'>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.58464 17.5003C13.9569 17.5003 17.5013 13.9559 17.5013 9.58366C17.5013 5.2114 13.9569 1.66699 9.58464 1.66699C5.21238 1.66699 1.66797 5.2114 1.66797 9.58366C1.66797 13.9559 5.21238 17.5003 9.58464 17.5003Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.3346 18.3337L16.668 16.667" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </Button>
                    <Form.Control type="text" placeholder="La" />
                    <Button type='button' className='mic p-0 m-0 bg-transparent border-0'>
                        <svg width="42" height="28" viewBox="0 0 42 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22.0013 16.917C23.843 16.917 25.3346 15.4253 25.3346 13.5837V9.00033C25.3346 7.15866 23.843 5.66699 22.0013 5.66699C20.1596 5.66699 18.668 7.15866 18.668 9.00033V13.5837C18.668 15.4253 20.1596 16.917 22.0013 16.917Z" stroke="#FF8211" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.625 12.042V13.4587C15.625 16.9753 18.4833 19.8337 22 19.8337C25.5167 19.8337 28.375 16.9753 28.375 13.4587V12.042" stroke="#FF8211" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.8398 9.35859C21.5898 9.08359 22.4065 9.08359 23.1565 9.35859" stroke="#FF8211" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M21.332 11.1246C21.7737 11.0079 22.232 11.0079 22.6737 11.1246" stroke="#FF8211" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 19.833V22.333" stroke="#FF8211" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </Button>
                </div>
            </div>
           <div className='top-search-result-box'>
                <ul className='p-0 m-0 list-unstyled d-flex align-items-center gap-2 flex-wrap'>
                    <li>
                        <Link href="" className='btn btn-pink d-flex align-items-center gap-1'>
                             <Image src={ImgSearch1} alt=''></Image>
                             <span>Kwame</span>
                             <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.14534 7.4805C8.2334 7.56856 8.28288 7.688 8.28288 7.81253C8.28288 7.93707 8.2334 8.0565 8.14534 8.14456C8.05728 8.23262 7.93785 8.2821 7.81331 8.2821C7.68878 8.2821 7.56934 8.23262 7.48128 8.14456L5.0012 5.6637L2.52034 8.14378C2.43228 8.23184 2.31285 8.28131 2.18831 8.28131C2.06378 8.28131 1.94434 8.23184 1.85628 8.14378C1.76822 8.05572 1.71875 7.93629 1.71875 7.81175C1.71875 7.68721 1.76822 7.56778 1.85628 7.47972L4.33714 4.99964L1.85706 2.51878C1.769 2.43072 1.71953 2.31129 1.71953 2.18675C1.71953 2.06221 1.769 1.94278 1.85706 1.85472C1.94512 1.76666 2.06456 1.71719 2.18909 1.71719C2.31363 1.71719 2.43307 1.76666 2.52113 1.85472L5.0012 4.33558L7.48206 1.85433C7.57012 1.76627 7.68956 1.7168 7.81409 1.7168C7.93863 1.7168 8.05806 1.76627 8.14612 1.85433C8.23419 1.94239 8.28366 2.06182 8.28366 2.18636C8.28366 2.3109 8.23419 2.43033 8.14612 2.51839L5.66527 4.99964L8.14534 7.4805Z" fill="#DB8AE8"/></svg>
                        </Link>
                    </li>
                    <li>
                        <Link href="" className='btn btn-pink d-flex align-items-center gap-1'>
                             <Image src={ImgSearch2} alt=''></Image>
                             <span>Kwame</span>
                             <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.14534 7.4805C8.2334 7.56856 8.28288 7.688 8.28288 7.81253C8.28288 7.93707 8.2334 8.0565 8.14534 8.14456C8.05728 8.23262 7.93785 8.2821 7.81331 8.2821C7.68878 8.2821 7.56934 8.23262 7.48128 8.14456L5.0012 5.6637L2.52034 8.14378C2.43228 8.23184 2.31285 8.28131 2.18831 8.28131C2.06378 8.28131 1.94434 8.23184 1.85628 8.14378C1.76822 8.05572 1.71875 7.93629 1.71875 7.81175C1.71875 7.68721 1.76822 7.56778 1.85628 7.47972L4.33714 4.99964L1.85706 2.51878C1.769 2.43072 1.71953 2.31129 1.71953 2.18675C1.71953 2.06221 1.769 1.94278 1.85706 1.85472C1.94512 1.76666 2.06456 1.71719 2.18909 1.71719C2.31363 1.71719 2.43307 1.76666 2.52113 1.85472L5.0012 4.33558L7.48206 1.85433C7.57012 1.76627 7.68956 1.7168 7.81409 1.7168C7.93863 1.7168 8.05806 1.76627 8.14612 1.85433C8.23419 1.94239 8.28366 2.06182 8.28366 2.18636C8.28366 2.3109 8.23419 2.43033 8.14612 2.51839L5.66527 4.99964L8.14534 7.4805Z" fill="#DB8AE8"/></svg>
                        </Link>
                    </li>
                </ul>
           </div>
           
            <hr className='light-grey-border' />
           <div className='bottom-serach-list-box'>
            <Form>
                <div className='form-list-box d-flex justify-content-between gap-2 align-items-center position-relative'>
                    <div className='left-box d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={ImgSearch1} alt=''></Image>
                        </div>
                        <div className='name-box'>
                            <p className='m-0 p-0'>Kwame</p>
                        </div>
                    </div>
                    <div className='right-box'>
                         <Form.Check aria-label="option 1" />
                    </div>
                </div>
                <div className='form-list-box d-flex justify-content-between gap-2 align-items-center position-relative'>
                    <div className='left-box d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={ImgSearch2} alt=''></Image>
                        </div>
                        <div className='name-box'>
                            <p className='m-0 p-0'>Kwame</p>
                        </div>
                    </div>
                    <div className='right-box'>
                         <Form.Check aria-label="option 1" />
                    </div>
                </div>
                <div className='form-list-box d-flex justify-content-between gap-2 align-items-center position-relative'>
                    <div className='left-box d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={ImgSearch3} alt=''></Image>
                        </div>
                        <div className='name-box'>
                            <p className='m-0 p-0'>Kwame</p>
                        </div>
                    </div>
                    <div className='right-box'>
                         <Form.Check aria-label="option 1" />
                    </div>
                </div>
                <div className='form-list-box d-flex justify-content-between gap-2 align-items-center position-relative'>
                    <div className='left-box d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={ImgSearch1} alt=''></Image>
                        </div>
                        <div className='name-box'>
                            <p className='m-0 p-0'>Kwame</p>
                        </div>
                    </div>
                    <div className='right-box'>
                         <Form.Check aria-label="option 1" />
                    </div>
                </div>
                <div className='form-list-box d-flex justify-content-between gap-2 align-items-center position-relative'>
                    <div className='left-box d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={ImgSearch2} alt=''></Image>
                        </div>
                        <div className='name-box'>
                            <p className='m-0 p-0'>Kwame</p>
                        </div>
                    </div>
                    <div className='right-box'>
                         <Form.Check aria-label="option 1" />
                    </div>
                </div>
                <div className='form-list-box d-flex justify-content-between gap-2 align-items-center position-relative'>
                    <div className='left-box d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={ImgSearch3} alt=''></Image>
                        </div>
                        <div className='name-box'>
                            <p className='m-0 p-0'>Kwame</p>
                        </div>
                    </div>
                    <div className='right-box'>
                         <Form.Check aria-label="option 1" />
                    </div>
                </div>
            </Form>
           </div>

          </Form>
        </div>
      </Modal.Body>
      <hr className='light-grey-border' />
      <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0">
        <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel </Button>
        <Button type='button' className='btn btn-primary'> Add Peoples </Button>
      </Modal.Footer>
    </Modal>
    </>
  )
}

export default TagPeoplesModal