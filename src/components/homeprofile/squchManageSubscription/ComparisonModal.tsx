import React from "react";
import Image from "next/image";
import { Button } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import CloseModal from "../../../../public/images/close-modal.png";
import PlanComparisonTable from "./PlanComparisonTable";

const ComparisonModal = ({ show, handleClose }: any) => {
  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      className="fade modal-filter pt-4 modal modal-interest"
    >
      <Modal.Header>
        <Button variant="close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="" />
        </Button>
      </Modal.Header>
      <Modal.Body className="filter-modal-body">
        <div className="modal-box">
          <div className="top-filter-modal">
            <h2>Plan Comparison</h2>
          </div>
          <div className="sec-platformpoints">
            <PlanComparisonTable />
          </div>
        </div>
      </Modal.Body>
      
    </Modal>
  );
};

export default ComparisonModal;
