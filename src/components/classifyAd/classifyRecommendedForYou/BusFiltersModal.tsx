"use client";
import React, { useState } from "react";
import Image from "next/image";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import CloseModal from "../../../../public/images/close-modal.png";
import Nav from "react-bootstrap/Nav";
import { Tab, Tabs, Accordion, Form } from "react-bootstrap";

import PriceRangeModal from "./PriceRangeModal";
import DiscardModal from "./DiscardModal";

const BusFiltersModal = ({ show, handleClose }: any) => {
      const [showDiscard, setDiscard] = useState(false);

      
  const handleDiscard = () => {
    handleClose(); 
    setTimeout(() => {
      setDiscard(true);
    }, 300);
  };

  const handleCloseAll = () => {
    setDiscard(false);
  };

  return (
    <div>
      <Modal show={show} onHide={handleClose} centered className="modal-filter review-modal-sec pt-4 modal-filters-busses filter-events-busses w-800 filter-add" >
        <Modal.Header>
          <Button variant="close-btn"  onClick={handleDiscard} >
            <Image src={CloseModal} alt="" />
          </Button>
        </Modal.Header>
        <Modal.Body className="review-modal-body px-0 pb-0 border-bottom">
          <div className="modal-block-header mb-0 border-bottom px-40">
            <h2 className="modal-title text-start text-capitalize">
              Filters Results
            </h2>
            <p>Apply Filters to your search</p>
          </div>
          <Tab.Container id="left-tabs-example" defaultActiveKey="first">
            <div className="d-flex filters-busses">
              <div className="col-auto">
                <div className="appnav-sidebar">
                  <Nav variant="pills" className="flex-column">
                    <Nav.Item>
                      <Nav.Link eventKey="first">Sort By</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="second">Brand</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="third">Modal</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="four">Warranty</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="five">Condition</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="six" className=" border-bottom-0">Price Range</Nav.Link>
                    </Nav.Item>
                  </Nav>
                </div>
              </div>
              <div className="flex-grow-1">
                <Tab.Content>
                  <Tab.Pane eventKey="first">
                    
                    <div className="accordion-body p-4">
                      <div className="bus-sorting-options-list">
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Relevance</b>
                          </label>
                        </div>
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Price : Low to High</b>
                          </label>
                        </div>
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Price : High to Low</b>
                          </label>
                        </div>
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Distance : Nearby First</b>
                          </label>
                        </div>
                      </div>
                    </div>

                  </Tab.Pane>
                  <Tab.Pane eventKey="second">
                    <div className="accordion-body p-4">
                      <div className="bus-filter-list">
                            <div className='bottom-serach-list-box overflow-x-auto'>
                                <div className="mx-fixed vh-50">
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Samsung</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Apple (iPhone)</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Tecno</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Infinix</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Huawei</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Itel</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Xiaomi</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Nokia</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                      </div>
                    </div>
                  </Tab.Pane>
                  <Tab.Pane eventKey="third">
                    <div className="accordion-body p-4">
                      <div className="bus-filter-list">
                            <div className='bottom-serach-list-box overflow-x-auto'>
                                <div className="mx-fixed vh-50">
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Galaxy A04 / A04s</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Galaxy A10 / A11 / A12 / A13</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Galaxy S10 / S10+</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Galaxy S21 / S21 FE / S21 Ultra</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Galaxy Note 9</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Galaxy Note 20 / 20 Ultra</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Galaxy M13 / M14</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Galaxy Z Fold 3 / 4 / 5</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                      </div>
                    </div>
                  </Tab.Pane>
                  <Tab.Pane eventKey="four">
                    <div className="accordion-body p-4">
                      <div className="bus-filter-list">
                            <div className='bottom-serach-list-box overflow-x-auto'>
                                <div className="mx-fixed vh-50">
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Under Manufacturer Warranty</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Expired</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>No Warranty</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                      </div>
                    </div>
                  </Tab.Pane>
                  <Tab.Pane eventKey="five">
                    <div className="accordion-body p-4">
                      <div className="bus-filter-list">
                            <div className='bottom-serach-list-box overflow-x-auto'>
                                <div className="mx-fixed vh-50">
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Like New</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Used</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Excellent Condition</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Fair Condition</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Needs Repair</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                      </div>
                    </div>
                  </Tab.Pane>
                  <Tab.Pane eventKey="six">
                    <div className="accordion-body p-4">
                      <div className="bus-sorting-options-list">
                        <div className="bus-sorting-options-list-item">
                          <PriceRangeModal />
                        </div>
                      </div>
                    </div>
                  </Tab.Pane>
                </Tab.Content>
              </div>
            </div>
          </Tab.Container>
        </Modal.Body>

        <Modal.Footer className="modal-footer-box d-flex align-items-center justify-content-end">
            <button className="btn btn-primary btn-light">Clear</button>
            <button className="btn btn-primary ">Apply Now</button>
        </Modal.Footer>
      </Modal>

      <DiscardModal  show={showDiscard} handleClose={handleCloseAll}/> 
    </div>
  );
};

export default BusFiltersModal;
