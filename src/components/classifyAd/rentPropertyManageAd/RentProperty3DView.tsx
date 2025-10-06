"use client";
import React from "react";
import { Modal, Button } from "react-bootstrap";
import Image from "next/image";
import CloseModal from "../../../../public/images/close-modal.png";
import Floor from "../../../../public/images/floore-img.png";


const RentProperty3DView = ({ show, handleClose }: any) => {
  
  return (
    <Modal show={show} onHide={handleClose} centered className="common-modal-sec maping-box photo-gallery-modal w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-24 pt-4">
        <div className="date-slider-sec position-relative">
            <iframe src="https://www.google.com/maps/embed?pb=!4v1754036870943!6m8!1m7!1syLHnHPr2Ooewi5_kcn-nmQ!2m2!1d22.76874022776806!2d75.86449053901791!3f236.37897!4f0!5f0.7820865974627469" width="600" height="450" loading="lazy" ></iframe>
        </div>
      </Modal.Body>
    </Modal>
  )
}

export default RentProperty3DView