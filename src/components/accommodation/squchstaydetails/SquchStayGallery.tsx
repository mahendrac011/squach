"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

import CloseModal from "../../../../public/images/close-modal.png";
import Gallery1 from "../../../../public/images/gallery-01.png";
import Gallery2 from "../../../../public/images/gallery-02.png";  
import Gallery3 from "../../../../public/images/gallery-03.png";  
import Gallery4 from "../../../../public/images/gallery-04.png";  
import Gallery5 from "../../../../public/images/gallery-05.png";  
import Gallery6 from "../../../../public/images/gallery-06.png";  


const SquchStayGallery = ({ show, handleClose }: any) => {
  return (
  <Modal show={show} onHide={handleClose} centered className="modal-filter gallery-modal-sec pt-4">
    <Modal.Header>
        <Button variant="close-btn" onClick={handleClose}>
            <Image src={CloseModal} alt="" />
        </Button>
    </Modal.Header>
    <Modal.Body className="gallery-modal-body">
        <h2>40 images</h2>
        <Tabs defaultActiveKey="All-box" id="justify-tab-example" className="mb-3" justify>
            <Tab eventKey="All-box" title="All">
                <div className='row'>
                  <div className='col-md-12'>
                    <div className='d-flex align-items-center justify-content-between gap-2'>
                      <h2>All Room</h2>
                      <span className='total-img'>26 images</span>
                    </div>
                  </div>
                  <div className='col-lg-12'>
                    <p>Classic</p>
                  </div>
                </div>
                <div className='img-gallery-bottom'>
                  <div className='img-gallery-sec d-flex flex-wrap justify-content-center column-gap-2 gap-2'>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery1}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery2}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery3}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery4}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery5}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery6}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery1}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery2}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery6}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery1}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery2}></Image>
                    </div>
                  </div>
                </div>
            </Tab>
            <Tab eventKey="Room" title="Room">
                <div className='row'>
                  <div className='col-md-12'>
                    <div className='d-flex align-items-center justify-content-between gap-2'>
                      <h2>Room</h2>
                      <span className='total-img'>4 images</span>
                    </div>
                  </div>
                  <div className='col-lg-12'>
                    <p>Classic</p>
                  </div>
                </div>
                <div className='img-gallery-bottom'>
                  <div className='img-gallery-sec d-flex flex-wrap justify-content-center column-gap-2 gap-2'>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery1}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery2}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery3}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery4}></Image>
                    </div>
                  </div>
                </div>
            </Tab>
            <Tab eventKey="Entrance" title="Entrance">
                <div className='row'>
                  <div className='col-md-12'>
                    <div className='d-flex align-items-center justify-content-between gap-2'>
                      <h2>Entrance</h2>
                      <span className='total-img'>6 images</span>
                    </div>
                  </div>
                  <div className='col-lg-12'>
                    <p>Classic</p>
                  </div>
                </div>
                <div className='img-gallery-bottom'>
                  <div className='img-gallery-sec d-flex flex-wrap justify-content-center column-gap-2 gap-2'>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery5}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery6}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery1}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery2}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery3}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery4}></Image>
                    </div>
                  </div>
                </div>
            </Tab>
            <Tab eventKey="Scenic" title="Scenic">
                <div className='row'>
                  <div className='col-md-12'>
                    <div className='d-flex align-items-center justify-content-between gap-2'>
                      <h2>Scenic</h2>
                      <span className='total-img'>8 images</span>
                    </div>
                  </div>
                  <div className='col-lg-12'>
                    <p>Classic</p>
                  </div>
                </div>
                <div className='img-gallery-bottom'>
                  <div className='img-gallery-sec d-flex flex-wrap justify-content-center column-gap-2 gap-2'>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery2}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery6}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery3}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery1}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery4}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery5}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery4}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery5}></Image>
                    </div>
                  </div>
                </div>
            </Tab>
            <Tab eventKey="Facade" title="Facade">
                <div className='row'>
                  <div className='col-md-12'>
                    <div className='d-flex align-items-center justify-content-between gap-2'>
                      <h2>Facade</h2>
                      <span className='total-img'>2 images</span>
                    </div>
                  </div>
                  <div className='col-lg-12'>
                    <p>Classic</p>
                  </div>
                </div>
                <div className='img-gallery-bottom'>
                  <div className='img-gallery-sec d-flex flex-wrap justify-content-center column-gap-2 gap-2'>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery2}></Image>
                    </div>
                    <div className='gallery-img'>
                      <Image alt='' src={Gallery6}></Image>
                    </div>
                  </div>
                </div>
            </Tab>
        </Tabs>

    </Modal.Body>
   
</Modal>
  )
}

export default SquchStayGallery