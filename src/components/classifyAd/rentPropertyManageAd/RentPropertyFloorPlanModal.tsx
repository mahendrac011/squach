"use client";
import React from "react";
import { Modal, Button } from "react-bootstrap";
import Image from "next/image";
import CloseModal from "../../../../public/images/close-modal.png";
import Floor from "../../../../public/images/floore-img.png";


const RentPropertyFloorPlanModal = ({ show, handleClose }: any) => {
  
  return (
    <Modal show={show} onHide={handleClose} centered className="common-modal-sec photo-gallery-modal w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-24 pt-4">
        <div className="date-slider-sec position-relative">
            <Image src={Floor} alt=""></Image>
        </div>
      </Modal.Body>
    </Modal>
  )
}

export default RentPropertyFloorPlanModal