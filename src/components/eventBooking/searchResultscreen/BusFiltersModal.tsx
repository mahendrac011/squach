"use client";
import React from "react";
import Image from "next/image";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import CloseModal from "../../../../public/images/close-modal.png";
import Nav from "react-bootstrap/Nav";
import { Tab, Tabs, Accordion, Form } from "react-bootstrap";

import Music01 from "../../../../public/images/music-01.png";
import Music02 from "../../../../public/images/music-02.png";
import Music03 from "../../../../public/images/music-03.png";
import Music04 from "../../../../public/images/music-04.png";
import Music05 from "../../../../public/images/music-05.png";
import Music06 from "../../../../public/images/music-06.png";
import Music07 from "../../../../public/images/music-07.png";
import Music08 from "../../../../public/images/music-08.png";
import Music09 from "../../../../public/images/music-09.png";
import Music10 from "../../../../public/images/music-10.png";

const BusFiltersModal = ({ show, handleClose }: any) => {
  // const [activeTab, setActiveTab] = useState("tab1");
  // const [isMobile, setIsMobile] = useState(false);

  // useEffect(() => {
  //     const checkMobile = () => setIsMobile(window.innerWidth < 991);
  //     checkMobile();
  //     window.addEventListener("resize", checkMobile);
  //     return () => window.removeEventListener("resize", checkMobile);
  // }, []);

  return (
    <div>
      <Modal
        show={show}
        onHide={handleClose}
        centered
        className="modal-filter review-modal-sec pt-4 modal-filters-busses filter-events-busses"
      >
        <Modal.Header>
          <Button variant="close-btn" onClick={handleClose}>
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
                      <Nav.Link eventKey="first">Continent</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="second">Country</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="third">City</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="four">Category</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="five">Type</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="six">Sorting</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="seven" className=" border-bottom-0">Other</Nav.Link>
                    </Nav.Item>
                  </Nav>
                </div>
              </div>
              <div className="flex-grow-1">
                <Tab.Content>
                  <Tab.Pane eventKey="first">
                    <div className="accordion-body p-4">
                      <div className="bus-filter-list">
                        <div className="bus-filter-list-item">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1">
                              <div className="d-flex align-items-center">
                                <p className="bus-dep-ttl">
                                  Africa
                                </p>
                              </div>
                            </div>
                            <div className="ms-auto">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bus-filter-list-item">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1">
                              <div className="d-flex align-items-center">
                                <p className="bus-dep-ttl">
                                  Asia
                                </p>
                              </div>
                            </div>
                            <div className="ms-auto">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bus-filter-list-item">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1">
                              <div className="d-flex align-items-center">
                                <p className="bus-dep-ttl">
                                  Europe
                                </p>
                              </div>
                            </div>
                            <div className="ms-auto">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bus-filter-list-item">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1">
                              <div className="d-flex align-items-center">
                                <p className="bus-dep-ttl">
                                  North America
                                </p>
                              </div>
                            </div>
                            <div className="ms-auto">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bus-filter-list-item">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1">
                              <div className="d-flex align-items-center">
                                <p className="bus-dep-ttl">
                                  South America
                                </p>
                              </div>
                            </div>
                            <div className="ms-auto">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bus-filter-list-item">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1">
                              <div className="d-flex align-items-center">
                                <p className="bus-dep-ttl">
                                  Australia
                                </p>
                              </div>
                            </div>
                            <div className="ms-auto">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Tab.Pane>
                  <Tab.Pane eventKey="second">
                    <div className="accordion-body p-4">
                      <div className="bus-filter-list">
                        
                        <Form className="mt-0">
                            <div className="mb-3">
                                <div className='set-search-location position-relative'>
                                    <Button type='button' className='btn-search p-0 m-0 bg-transparent border-0'>
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.58464 17.5003C13.9569 17.5003 17.5013 13.9559 17.5013 9.58366C17.5013 5.2114 13.9569 1.66699 9.58464 1.66699C5.21238 1.66699 1.66797 5.2114 1.66797 9.58366C1.66797 13.9559 5.21238 17.5003 9.58464 17.5003Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.3346 18.3337L16.668 16.667" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    </Button>
                                    <Form.Control type="text" placeholder="search here" className=" rounded-2" />
                                </div>
                            </div>
                        
                            <div className='bottom-serach-list-box overflow-x-auto'>
                                <div className=" vh-50">
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44045)"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267526 13.2832H19.7898V13.5004H19.778V14.912C19.778 17.6088 17.5914 19.7982 14.8975 19.7984H5.13639C4.80576 19.7984 4.48277 19.7654 4.17047 19.7025L4.14433 19.6972C2.41186 19.3385 1.01404 18.0592 0.484604 16.3936L0.477702 16.3717C0.333553 15.9107 0.255859 15.4204 0.255859 14.912V13.5004H0.267526V13.2832Z" fill="#007C52"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76758H19.7898V13.2828H0.267578V6.76758Z" fill="#FED934"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76717V6.54996H0.279306V5.13835C0.279306 2.78078 1.95045 0.810957 4.17052 0.352613L4.20051 0.346505C4.51074 0.284509 4.83153 0.251953 5.15984 0.251953H14.921C17.0988 0.251953 18.9454 1.68324 19.5727 3.65673L19.5796 3.67866C19.7238 4.13969 19.8015 4.62998 19.8015 5.13835V6.54996H19.7898V6.76717H0.267578Z" fill="#DE2B33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.99219 6.75391L10.7959 9.2273H13.3965L11.2928 10.7562L12.0965 13.2296L9.99219 11.7007L7.88789 13.2296L8.69163 10.7562L6.58789 9.2273H9.18846L9.99219 6.75391Z" fill="black"/></g><defs><clipPath id="clip0_16445_44045"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Ghana</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44059)"><path d="M19.8109 13.2701C19.763 13.6868 19.7055 14.1035 19.6383 14.5201C19.5435 15.1128 19.4297 15.7044 19.2969 16.2947C18.9777 17.6229 17.6246 18.9768 16.2957 19.2959C14.2935 19.748 12.2486 19.9841 10.1961 20.0002H9.80547C8.26836 19.9892 6.73468 19.8534 5.21953 19.5943C4.71536 19.5084 4.21133 19.4089 3.70742 19.2959C3.6293 19.2772 3.55117 19.2549 3.47305 19.2295C2.22344 18.8182 1.00547 17.5455 0.703906 16.2947C0.625781 15.9494 0.554557 15.6036 0.490234 15.2572C0.405078 14.8018 0.331119 14.346 0.268359 13.89C-0.089453 11.3096 -0.089453 8.69203 0.268359 6.11153C0.330859 5.65502 0.404817 5.19929 0.490234 4.74434C0.554557 4.39721 0.625781 4.05099 0.703906 3.70567C1.01641 2.41036 2.31094 1.09395 3.6043 0.730673C3.63828 0.721298 3.67227 0.712704 3.70586 0.704501C4.25977 0.580282 4.81406 0.4726 5.36875 0.381454C8.9976 -0.219015 12.7085 -0.109703 16.2957 0.703329C17.6238 1.02247 18.9777 2.37716 19.2969 3.7045C19.4297 4.29513 19.5435 4.88666 19.6383 5.47911C19.7057 5.89578 19.7633 6.31244 19.8109 6.72911C20.0641 8.9021 20.0641 11.0971 19.8109 13.2701Z" fill="#007749"/><path d="M8.04883 10L0.490234 15.257C0.405078 14.8016 0.331119 14.3458 0.268359 13.8898C-0.089453 11.3093 -0.089453 8.69182 0.268359 6.11133C0.330859 5.65482 0.404817 5.19909 0.490234 4.74414L8.04883 10Z" fill="#FFB81C"/><path d="M5.85937 10.0008L0.268359 13.8898C-0.089453 11.3094 -0.089453 8.69182 0.268359 6.11133L5.85937 10.0008Z" fill="black"/><path d="M19.8102 6.7295H12.5445L3.60352 0.730673C3.6375 0.721298 3.67148 0.712704 3.70508 0.704501C4.25898 0.580282 4.81328 0.4726 5.36797 0.381454C8.99682 -0.219015 12.7077 -0.109703 16.2949 0.703329C17.623 1.02247 18.977 2.37716 19.2961 3.7045C19.4289 4.29513 19.5427 4.88666 19.6375 5.47911C19.705 5.89578 19.7625 6.31257 19.8102 6.7295Z" fill="#F2F2F2"/><path d="M19.6387 5.48028H12.9199L5.36914 0.381454C8.99799 -0.219015 12.7089 -0.109703 16.2961 0.703329C17.6242 1.02247 18.9781 2.37716 19.2973 3.7045C19.4301 4.29591 19.5439 4.88783 19.6387 5.48028Z" fill="#E03C31"/><path d="M19.8105 13.2695C19.7626 13.6862 19.7051 14.1029 19.6379 14.5195C19.5431 15.1122 19.4293 15.7038 19.2965 16.2941C18.9773 17.6223 17.6242 18.9762 16.2953 19.2953C14.2931 19.7474 12.2482 19.9836 10.1957 19.9996H9.80508C8.26797 19.9886 6.73429 19.8528 5.21914 19.5938C4.71497 19.5078 4.21094 19.4083 3.70703 19.2953C3.62891 19.2766 3.55078 19.2543 3.47266 19.2289L12.248 13.2695H19.8105Z" fill="#F2F2F2"/><path d="M19.6375 14.5195C19.5427 15.1122 19.4289 15.7038 19.2961 16.2941C18.977 17.6223 17.6238 18.9762 16.2949 19.2953C14.2927 19.7474 12.2478 19.9836 10.1953 19.9996H9.80469C8.26758 19.9886 6.7339 19.8528 5.21875 19.5938L12.6207 14.5195H19.6375Z" fill="#001489"/></g><defs><clipPath id="clip0_16445_44059"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>South Africa</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44045)"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267526 13.2832H19.7898V13.5004H19.778V14.912C19.778 17.6088 17.5914 19.7982 14.8975 19.7984H5.13639C4.80576 19.7984 4.48277 19.7654 4.17047 19.7025L4.14433 19.6972C2.41186 19.3385 1.01404 18.0592 0.484604 16.3936L0.477702 16.3717C0.333553 15.9107 0.255859 15.4204 0.255859 14.912V13.5004H0.267526V13.2832Z" fill="#007C52"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76758H19.7898V13.2828H0.267578V6.76758Z" fill="#FED934"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76717V6.54996H0.279306V5.13835C0.279306 2.78078 1.95045 0.810957 4.17052 0.352613L4.20051 0.346505C4.51074 0.284509 4.83153 0.251953 5.15984 0.251953H14.921C17.0988 0.251953 18.9454 1.68324 19.5727 3.65673L19.5796 3.67866C19.7238 4.13969 19.8015 4.62998 19.8015 5.13835V6.54996H19.7898V6.76717H0.267578Z" fill="#DE2B33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.99219 6.75391L10.7959 9.2273H13.3965L11.2928 10.7562L12.0965 13.2296L9.99219 11.7007L7.88789 13.2296L8.69163 10.7562L6.58789 9.2273H9.18846L9.99219 6.75391Z" fill="black"/></g><defs><clipPath id="clip0_16445_44045"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Ghana</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44059)"><path d="M19.8109 13.2701C19.763 13.6868 19.7055 14.1035 19.6383 14.5201C19.5435 15.1128 19.4297 15.7044 19.2969 16.2947C18.9777 17.6229 17.6246 18.9768 16.2957 19.2959C14.2935 19.748 12.2486 19.9841 10.1961 20.0002H9.80547C8.26836 19.9892 6.73468 19.8534 5.21953 19.5943C4.71536 19.5084 4.21133 19.4089 3.70742 19.2959C3.6293 19.2772 3.55117 19.2549 3.47305 19.2295C2.22344 18.8182 1.00547 17.5455 0.703906 16.2947C0.625781 15.9494 0.554557 15.6036 0.490234 15.2572C0.405078 14.8018 0.331119 14.346 0.268359 13.89C-0.089453 11.3096 -0.089453 8.69203 0.268359 6.11153C0.330859 5.65502 0.404817 5.19929 0.490234 4.74434C0.554557 4.39721 0.625781 4.05099 0.703906 3.70567C1.01641 2.41036 2.31094 1.09395 3.6043 0.730673C3.63828 0.721298 3.67227 0.712704 3.70586 0.704501C4.25977 0.580282 4.81406 0.4726 5.36875 0.381454C8.9976 -0.219015 12.7085 -0.109703 16.2957 0.703329C17.6238 1.02247 18.9777 2.37716 19.2969 3.7045C19.4297 4.29513 19.5435 4.88666 19.6383 5.47911C19.7057 5.89578 19.7633 6.31244 19.8109 6.72911C20.0641 8.9021 20.0641 11.0971 19.8109 13.2701Z" fill="#007749"/><path d="M8.04883 10L0.490234 15.257C0.405078 14.8016 0.331119 14.3458 0.268359 13.8898C-0.089453 11.3093 -0.089453 8.69182 0.268359 6.11133C0.330859 5.65482 0.404817 5.19909 0.490234 4.74414L8.04883 10Z" fill="#FFB81C"/><path d="M5.85937 10.0008L0.268359 13.8898C-0.089453 11.3094 -0.089453 8.69182 0.268359 6.11133L5.85937 10.0008Z" fill="black"/><path d="M19.8102 6.7295H12.5445L3.60352 0.730673C3.6375 0.721298 3.67148 0.712704 3.70508 0.704501C4.25898 0.580282 4.81328 0.4726 5.36797 0.381454C8.99682 -0.219015 12.7077 -0.109703 16.2949 0.703329C17.623 1.02247 18.977 2.37716 19.2961 3.7045C19.4289 4.29513 19.5427 4.88666 19.6375 5.47911C19.705 5.89578 19.7625 6.31257 19.8102 6.7295Z" fill="#F2F2F2"/><path d="M19.6387 5.48028H12.9199L5.36914 0.381454C8.99799 -0.219015 12.7089 -0.109703 16.2961 0.703329C17.6242 1.02247 18.9781 2.37716 19.2973 3.7045C19.4301 4.29591 19.5439 4.88783 19.6387 5.48028Z" fill="#E03C31"/><path d="M19.8105 13.2695C19.7626 13.6862 19.7051 14.1029 19.6379 14.5195C19.5431 15.1122 19.4293 15.7038 19.2965 16.2941C18.9773 17.6223 17.6242 18.9762 16.2953 19.2953C14.2931 19.7474 12.2482 19.9836 10.1957 19.9996H9.80508C8.26797 19.9886 6.73429 19.8528 5.21914 19.5938C4.71497 19.5078 4.21094 19.4083 3.70703 19.2953C3.62891 19.2766 3.55078 19.2543 3.47266 19.2289L12.248 13.2695H19.8105Z" fill="#F2F2F2"/><path d="M19.6375 14.5195C19.5427 15.1122 19.4289 15.7038 19.2961 16.2941C18.977 17.6223 17.6238 18.9762 16.2949 19.2953C14.2927 19.7474 12.2478 19.9836 10.1953 19.9996H9.80469C8.26758 19.9886 6.7339 19.8528 5.21875 19.5938L12.6207 14.5195H19.6375Z" fill="#001489"/></g><defs><clipPath id="clip0_16445_44059"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>South Africa</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44045)"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267526 13.2832H19.7898V13.5004H19.778V14.912C19.778 17.6088 17.5914 19.7982 14.8975 19.7984H5.13639C4.80576 19.7984 4.48277 19.7654 4.17047 19.7025L4.14433 19.6972C2.41186 19.3385 1.01404 18.0592 0.484604 16.3936L0.477702 16.3717C0.333553 15.9107 0.255859 15.4204 0.255859 14.912V13.5004H0.267526V13.2832Z" fill="#007C52"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76758H19.7898V13.2828H0.267578V6.76758Z" fill="#FED934"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76717V6.54996H0.279306V5.13835C0.279306 2.78078 1.95045 0.810957 4.17052 0.352613L4.20051 0.346505C4.51074 0.284509 4.83153 0.251953 5.15984 0.251953H14.921C17.0988 0.251953 18.9454 1.68324 19.5727 3.65673L19.5796 3.67866C19.7238 4.13969 19.8015 4.62998 19.8015 5.13835V6.54996H19.7898V6.76717H0.267578Z" fill="#DE2B33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.99219 6.75391L10.7959 9.2273H13.3965L11.2928 10.7562L12.0965 13.2296L9.99219 11.7007L7.88789 13.2296L8.69163 10.7562L6.58789 9.2273H9.18846L9.99219 6.75391Z" fill="black"/></g><defs><clipPath id="clip0_16445_44045"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Ghana</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44059)"><path d="M19.8109 13.2701C19.763 13.6868 19.7055 14.1035 19.6383 14.5201C19.5435 15.1128 19.4297 15.7044 19.2969 16.2947C18.9777 17.6229 17.6246 18.9768 16.2957 19.2959C14.2935 19.748 12.2486 19.9841 10.1961 20.0002H9.80547C8.26836 19.9892 6.73468 19.8534 5.21953 19.5943C4.71536 19.5084 4.21133 19.4089 3.70742 19.2959C3.6293 19.2772 3.55117 19.2549 3.47305 19.2295C2.22344 18.8182 1.00547 17.5455 0.703906 16.2947C0.625781 15.9494 0.554557 15.6036 0.490234 15.2572C0.405078 14.8018 0.331119 14.346 0.268359 13.89C-0.089453 11.3096 -0.089453 8.69203 0.268359 6.11153C0.330859 5.65502 0.404817 5.19929 0.490234 4.74434C0.554557 4.39721 0.625781 4.05099 0.703906 3.70567C1.01641 2.41036 2.31094 1.09395 3.6043 0.730673C3.63828 0.721298 3.67227 0.712704 3.70586 0.704501C4.25977 0.580282 4.81406 0.4726 5.36875 0.381454C8.9976 -0.219015 12.7085 -0.109703 16.2957 0.703329C17.6238 1.02247 18.9777 2.37716 19.2969 3.7045C19.4297 4.29513 19.5435 4.88666 19.6383 5.47911C19.7057 5.89578 19.7633 6.31244 19.8109 6.72911C20.0641 8.9021 20.0641 11.0971 19.8109 13.2701Z" fill="#007749"/><path d="M8.04883 10L0.490234 15.257C0.405078 14.8016 0.331119 14.3458 0.268359 13.8898C-0.089453 11.3093 -0.089453 8.69182 0.268359 6.11133C0.330859 5.65482 0.404817 5.19909 0.490234 4.74414L8.04883 10Z" fill="#FFB81C"/><path d="M5.85937 10.0008L0.268359 13.8898C-0.089453 11.3094 -0.089453 8.69182 0.268359 6.11133L5.85937 10.0008Z" fill="black"/><path d="M19.8102 6.7295H12.5445L3.60352 0.730673C3.6375 0.721298 3.67148 0.712704 3.70508 0.704501C4.25898 0.580282 4.81328 0.4726 5.36797 0.381454C8.99682 -0.219015 12.7077 -0.109703 16.2949 0.703329C17.623 1.02247 18.977 2.37716 19.2961 3.7045C19.4289 4.29513 19.5427 4.88666 19.6375 5.47911C19.705 5.89578 19.7625 6.31257 19.8102 6.7295Z" fill="#F2F2F2"/><path d="M19.6387 5.48028H12.9199L5.36914 0.381454C8.99799 -0.219015 12.7089 -0.109703 16.2961 0.703329C17.6242 1.02247 18.9781 2.37716 19.2973 3.7045C19.4301 4.29591 19.5439 4.88783 19.6387 5.48028Z" fill="#E03C31"/><path d="M19.8105 13.2695C19.7626 13.6862 19.7051 14.1029 19.6379 14.5195C19.5431 15.1122 19.4293 15.7038 19.2965 16.2941C18.9773 17.6223 17.6242 18.9762 16.2953 19.2953C14.2931 19.7474 12.2482 19.9836 10.1957 19.9996H9.80508C8.26797 19.9886 6.73429 19.8528 5.21914 19.5938C4.71497 19.5078 4.21094 19.4083 3.70703 19.2953C3.62891 19.2766 3.55078 19.2543 3.47266 19.2289L12.248 13.2695H19.8105Z" fill="#F2F2F2"/><path d="M19.6375 14.5195C19.5427 15.1122 19.4289 15.7038 19.2961 16.2941C18.977 17.6223 17.6238 18.9762 16.2949 19.2953C14.2927 19.7474 12.2478 19.9836 10.1953 19.9996H9.80469C8.26758 19.9886 6.7339 19.8528 5.21875 19.5938L12.6207 14.5195H19.6375Z" fill="#001489"/></g><defs><clipPath id="clip0_16445_44059"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>South Africa</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44045)"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267526 13.2832H19.7898V13.5004H19.778V14.912C19.778 17.6088 17.5914 19.7982 14.8975 19.7984H5.13639C4.80576 19.7984 4.48277 19.7654 4.17047 19.7025L4.14433 19.6972C2.41186 19.3385 1.01404 18.0592 0.484604 16.3936L0.477702 16.3717C0.333553 15.9107 0.255859 15.4204 0.255859 14.912V13.5004H0.267526V13.2832Z" fill="#007C52"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76758H19.7898V13.2828H0.267578V6.76758Z" fill="#FED934"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76717V6.54996H0.279306V5.13835C0.279306 2.78078 1.95045 0.810957 4.17052 0.352613L4.20051 0.346505C4.51074 0.284509 4.83153 0.251953 5.15984 0.251953H14.921C17.0988 0.251953 18.9454 1.68324 19.5727 3.65673L19.5796 3.67866C19.7238 4.13969 19.8015 4.62998 19.8015 5.13835V6.54996H19.7898V6.76717H0.267578Z" fill="#DE2B33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.99219 6.75391L10.7959 9.2273H13.3965L11.2928 10.7562L12.0965 13.2296L9.99219 11.7007L7.88789 13.2296L8.69163 10.7562L6.58789 9.2273H9.18846L9.99219 6.75391Z" fill="black"/></g><defs><clipPath id="clip0_16445_44045"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Ghana</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44059)"><path d="M19.8109 13.2701C19.763 13.6868 19.7055 14.1035 19.6383 14.5201C19.5435 15.1128 19.4297 15.7044 19.2969 16.2947C18.9777 17.6229 17.6246 18.9768 16.2957 19.2959C14.2935 19.748 12.2486 19.9841 10.1961 20.0002H9.80547C8.26836 19.9892 6.73468 19.8534 5.21953 19.5943C4.71536 19.5084 4.21133 19.4089 3.70742 19.2959C3.6293 19.2772 3.55117 19.2549 3.47305 19.2295C2.22344 18.8182 1.00547 17.5455 0.703906 16.2947C0.625781 15.9494 0.554557 15.6036 0.490234 15.2572C0.405078 14.8018 0.331119 14.346 0.268359 13.89C-0.089453 11.3096 -0.089453 8.69203 0.268359 6.11153C0.330859 5.65502 0.404817 5.19929 0.490234 4.74434C0.554557 4.39721 0.625781 4.05099 0.703906 3.70567C1.01641 2.41036 2.31094 1.09395 3.6043 0.730673C3.63828 0.721298 3.67227 0.712704 3.70586 0.704501C4.25977 0.580282 4.81406 0.4726 5.36875 0.381454C8.9976 -0.219015 12.7085 -0.109703 16.2957 0.703329C17.6238 1.02247 18.9777 2.37716 19.2969 3.7045C19.4297 4.29513 19.5435 4.88666 19.6383 5.47911C19.7057 5.89578 19.7633 6.31244 19.8109 6.72911C20.0641 8.9021 20.0641 11.0971 19.8109 13.2701Z" fill="#007749"/><path d="M8.04883 10L0.490234 15.257C0.405078 14.8016 0.331119 14.3458 0.268359 13.8898C-0.089453 11.3093 -0.089453 8.69182 0.268359 6.11133C0.330859 5.65482 0.404817 5.19909 0.490234 4.74414L8.04883 10Z" fill="#FFB81C"/><path d="M5.85937 10.0008L0.268359 13.8898C-0.089453 11.3094 -0.089453 8.69182 0.268359 6.11133L5.85937 10.0008Z" fill="black"/><path d="M19.8102 6.7295H12.5445L3.60352 0.730673C3.6375 0.721298 3.67148 0.712704 3.70508 0.704501C4.25898 0.580282 4.81328 0.4726 5.36797 0.381454C8.99682 -0.219015 12.7077 -0.109703 16.2949 0.703329C17.623 1.02247 18.977 2.37716 19.2961 3.7045C19.4289 4.29513 19.5427 4.88666 19.6375 5.47911C19.705 5.89578 19.7625 6.31257 19.8102 6.7295Z" fill="#F2F2F2"/><path d="M19.6387 5.48028H12.9199L5.36914 0.381454C8.99799 -0.219015 12.7089 -0.109703 16.2961 0.703329C17.6242 1.02247 18.9781 2.37716 19.2973 3.7045C19.4301 4.29591 19.5439 4.88783 19.6387 5.48028Z" fill="#E03C31"/><path d="M19.8105 13.2695C19.7626 13.6862 19.7051 14.1029 19.6379 14.5195C19.5431 15.1122 19.4293 15.7038 19.2965 16.2941C18.9773 17.6223 17.6242 18.9762 16.2953 19.2953C14.2931 19.7474 12.2482 19.9836 10.1957 19.9996H9.80508C8.26797 19.9886 6.73429 19.8528 5.21914 19.5938C4.71497 19.5078 4.21094 19.4083 3.70703 19.2953C3.62891 19.2766 3.55078 19.2543 3.47266 19.2289L12.248 13.2695H19.8105Z" fill="#F2F2F2"/><path d="M19.6375 14.5195C19.5427 15.1122 19.4289 15.7038 19.2961 16.2941C18.977 17.6223 17.6238 18.9762 16.2949 19.2953C14.2927 19.7474 12.2478 19.9836 10.1953 19.9996H9.80469C8.26758 19.9886 6.7339 19.8528 5.21875 19.5938L12.6207 14.5195H19.6375Z" fill="#001489"/></g><defs><clipPath id="clip0_16445_44059"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>South Africa</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44045)"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267526 13.2832H19.7898V13.5004H19.778V14.912C19.778 17.6088 17.5914 19.7982 14.8975 19.7984H5.13639C4.80576 19.7984 4.48277 19.7654 4.17047 19.7025L4.14433 19.6972C2.41186 19.3385 1.01404 18.0592 0.484604 16.3936L0.477702 16.3717C0.333553 15.9107 0.255859 15.4204 0.255859 14.912V13.5004H0.267526V13.2832Z" fill="#007C52"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76758H19.7898V13.2828H0.267578V6.76758Z" fill="#FED934"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76717V6.54996H0.279306V5.13835C0.279306 2.78078 1.95045 0.810957 4.17052 0.352613L4.20051 0.346505C4.51074 0.284509 4.83153 0.251953 5.15984 0.251953H14.921C17.0988 0.251953 18.9454 1.68324 19.5727 3.65673L19.5796 3.67866C19.7238 4.13969 19.8015 4.62998 19.8015 5.13835V6.54996H19.7898V6.76717H0.267578Z" fill="#DE2B33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.99219 6.75391L10.7959 9.2273H13.3965L11.2928 10.7562L12.0965 13.2296L9.99219 11.7007L7.88789 13.2296L8.69163 10.7562L6.58789 9.2273H9.18846L9.99219 6.75391Z" fill="black"/></g><defs><clipPath id="clip0_16445_44045"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Ghana</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44059)"><path d="M19.8109 13.2701C19.763 13.6868 19.7055 14.1035 19.6383 14.5201C19.5435 15.1128 19.4297 15.7044 19.2969 16.2947C18.9777 17.6229 17.6246 18.9768 16.2957 19.2959C14.2935 19.748 12.2486 19.9841 10.1961 20.0002H9.80547C8.26836 19.9892 6.73468 19.8534 5.21953 19.5943C4.71536 19.5084 4.21133 19.4089 3.70742 19.2959C3.6293 19.2772 3.55117 19.2549 3.47305 19.2295C2.22344 18.8182 1.00547 17.5455 0.703906 16.2947C0.625781 15.9494 0.554557 15.6036 0.490234 15.2572C0.405078 14.8018 0.331119 14.346 0.268359 13.89C-0.089453 11.3096 -0.089453 8.69203 0.268359 6.11153C0.330859 5.65502 0.404817 5.19929 0.490234 4.74434C0.554557 4.39721 0.625781 4.05099 0.703906 3.70567C1.01641 2.41036 2.31094 1.09395 3.6043 0.730673C3.63828 0.721298 3.67227 0.712704 3.70586 0.704501C4.25977 0.580282 4.81406 0.4726 5.36875 0.381454C8.9976 -0.219015 12.7085 -0.109703 16.2957 0.703329C17.6238 1.02247 18.9777 2.37716 19.2969 3.7045C19.4297 4.29513 19.5435 4.88666 19.6383 5.47911C19.7057 5.89578 19.7633 6.31244 19.8109 6.72911C20.0641 8.9021 20.0641 11.0971 19.8109 13.2701Z" fill="#007749"/><path d="M8.04883 10L0.490234 15.257C0.405078 14.8016 0.331119 14.3458 0.268359 13.8898C-0.089453 11.3093 -0.089453 8.69182 0.268359 6.11133C0.330859 5.65482 0.404817 5.19909 0.490234 4.74414L8.04883 10Z" fill="#FFB81C"/><path d="M5.85937 10.0008L0.268359 13.8898C-0.089453 11.3094 -0.089453 8.69182 0.268359 6.11133L5.85937 10.0008Z" fill="black"/><path d="M19.8102 6.7295H12.5445L3.60352 0.730673C3.6375 0.721298 3.67148 0.712704 3.70508 0.704501C4.25898 0.580282 4.81328 0.4726 5.36797 0.381454C8.99682 -0.219015 12.7077 -0.109703 16.2949 0.703329C17.623 1.02247 18.977 2.37716 19.2961 3.7045C19.4289 4.29513 19.5427 4.88666 19.6375 5.47911C19.705 5.89578 19.7625 6.31257 19.8102 6.7295Z" fill="#F2F2F2"/><path d="M19.6387 5.48028H12.9199L5.36914 0.381454C8.99799 -0.219015 12.7089 -0.109703 16.2961 0.703329C17.6242 1.02247 18.9781 2.37716 19.2973 3.7045C19.4301 4.29591 19.5439 4.88783 19.6387 5.48028Z" fill="#E03C31"/><path d="M19.8105 13.2695C19.7626 13.6862 19.7051 14.1029 19.6379 14.5195C19.5431 15.1122 19.4293 15.7038 19.2965 16.2941C18.9773 17.6223 17.6242 18.9762 16.2953 19.2953C14.2931 19.7474 12.2482 19.9836 10.1957 19.9996H9.80508C8.26797 19.9886 6.73429 19.8528 5.21914 19.5938C4.71497 19.5078 4.21094 19.4083 3.70703 19.2953C3.62891 19.2766 3.55078 19.2543 3.47266 19.2289L12.248 13.2695H19.8105Z" fill="#F2F2F2"/><path d="M19.6375 14.5195C19.5427 15.1122 19.4289 15.7038 19.2961 16.2941C18.977 17.6223 17.6238 18.9762 16.2949 19.2953C14.2927 19.7474 12.2478 19.9836 10.1953 19.9996H9.80469C8.26758 19.9886 6.7339 19.8528 5.21875 19.5938L12.6207 14.5195H19.6375Z" fill="#001489"/></g><defs><clipPath id="clip0_16445_44059"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>South Africa</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44045)"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267526 13.2832H19.7898V13.5004H19.778V14.912C19.778 17.6088 17.5914 19.7982 14.8975 19.7984H5.13639C4.80576 19.7984 4.48277 19.7654 4.17047 19.7025L4.14433 19.6972C2.41186 19.3385 1.01404 18.0592 0.484604 16.3936L0.477702 16.3717C0.333553 15.9107 0.255859 15.4204 0.255859 14.912V13.5004H0.267526V13.2832Z" fill="#007C52"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76758H19.7898V13.2828H0.267578V6.76758Z" fill="#FED934"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76717V6.54996H0.279306V5.13835C0.279306 2.78078 1.95045 0.810957 4.17052 0.352613L4.20051 0.346505C4.51074 0.284509 4.83153 0.251953 5.15984 0.251953H14.921C17.0988 0.251953 18.9454 1.68324 19.5727 3.65673L19.5796 3.67866C19.7238 4.13969 19.8015 4.62998 19.8015 5.13835V6.54996H19.7898V6.76717H0.267578Z" fill="#DE2B33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.99219 6.75391L10.7959 9.2273H13.3965L11.2928 10.7562L12.0965 13.2296L9.99219 11.7007L7.88789 13.2296L8.69163 10.7562L6.58789 9.2273H9.18846L9.99219 6.75391Z" fill="black"/></g><defs><clipPath id="clip0_16445_44045"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Ghana</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44059)"><path d="M19.8109 13.2701C19.763 13.6868 19.7055 14.1035 19.6383 14.5201C19.5435 15.1128 19.4297 15.7044 19.2969 16.2947C18.9777 17.6229 17.6246 18.9768 16.2957 19.2959C14.2935 19.748 12.2486 19.9841 10.1961 20.0002H9.80547C8.26836 19.9892 6.73468 19.8534 5.21953 19.5943C4.71536 19.5084 4.21133 19.4089 3.70742 19.2959C3.6293 19.2772 3.55117 19.2549 3.47305 19.2295C2.22344 18.8182 1.00547 17.5455 0.703906 16.2947C0.625781 15.9494 0.554557 15.6036 0.490234 15.2572C0.405078 14.8018 0.331119 14.346 0.268359 13.89C-0.089453 11.3096 -0.089453 8.69203 0.268359 6.11153C0.330859 5.65502 0.404817 5.19929 0.490234 4.74434C0.554557 4.39721 0.625781 4.05099 0.703906 3.70567C1.01641 2.41036 2.31094 1.09395 3.6043 0.730673C3.63828 0.721298 3.67227 0.712704 3.70586 0.704501C4.25977 0.580282 4.81406 0.4726 5.36875 0.381454C8.9976 -0.219015 12.7085 -0.109703 16.2957 0.703329C17.6238 1.02247 18.9777 2.37716 19.2969 3.7045C19.4297 4.29513 19.5435 4.88666 19.6383 5.47911C19.7057 5.89578 19.7633 6.31244 19.8109 6.72911C20.0641 8.9021 20.0641 11.0971 19.8109 13.2701Z" fill="#007749"/><path d="M8.04883 10L0.490234 15.257C0.405078 14.8016 0.331119 14.3458 0.268359 13.8898C-0.089453 11.3093 -0.089453 8.69182 0.268359 6.11133C0.330859 5.65482 0.404817 5.19909 0.490234 4.74414L8.04883 10Z" fill="#FFB81C"/><path d="M5.85937 10.0008L0.268359 13.8898C-0.089453 11.3094 -0.089453 8.69182 0.268359 6.11133L5.85937 10.0008Z" fill="black"/><path d="M19.8102 6.7295H12.5445L3.60352 0.730673C3.6375 0.721298 3.67148 0.712704 3.70508 0.704501C4.25898 0.580282 4.81328 0.4726 5.36797 0.381454C8.99682 -0.219015 12.7077 -0.109703 16.2949 0.703329C17.623 1.02247 18.977 2.37716 19.2961 3.7045C19.4289 4.29513 19.5427 4.88666 19.6375 5.47911C19.705 5.89578 19.7625 6.31257 19.8102 6.7295Z" fill="#F2F2F2"/><path d="M19.6387 5.48028H12.9199L5.36914 0.381454C8.99799 -0.219015 12.7089 -0.109703 16.2961 0.703329C17.6242 1.02247 18.9781 2.37716 19.2973 3.7045C19.4301 4.29591 19.5439 4.88783 19.6387 5.48028Z" fill="#E03C31"/><path d="M19.8105 13.2695C19.7626 13.6862 19.7051 14.1029 19.6379 14.5195C19.5431 15.1122 19.4293 15.7038 19.2965 16.2941C18.9773 17.6223 17.6242 18.9762 16.2953 19.2953C14.2931 19.7474 12.2482 19.9836 10.1957 19.9996H9.80508C8.26797 19.9886 6.73429 19.8528 5.21914 19.5938C4.71497 19.5078 4.21094 19.4083 3.70703 19.2953C3.62891 19.2766 3.55078 19.2543 3.47266 19.2289L12.248 13.2695H19.8105Z" fill="#F2F2F2"/><path d="M19.6375 14.5195C19.5427 15.1122 19.4289 15.7038 19.2961 16.2941C18.977 17.6223 17.6238 18.9762 16.2949 19.2953C14.2927 19.7474 12.2478 19.9836 10.1953 19.9996H9.80469C8.26758 19.9886 6.7339 19.8528 5.21875 19.5938L12.6207 14.5195H19.6375Z" fill="#001489"/></g><defs><clipPath id="clip0_16445_44059"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>South Africa</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </Form>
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
                                            <div className='img-box'>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44045)"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267526 13.2832H19.7898V13.5004H19.778V14.912C19.778 17.6088 17.5914 19.7982 14.8975 19.7984H5.13639C4.80576 19.7984 4.48277 19.7654 4.17047 19.7025L4.14433 19.6972C2.41186 19.3385 1.01404 18.0592 0.484604 16.3936L0.477702 16.3717C0.333553 15.9107 0.255859 15.4204 0.255859 14.912V13.5004H0.267526V13.2832Z" fill="#007C52"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76758H19.7898V13.2828H0.267578V6.76758Z" fill="#FED934"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76717V6.54996H0.279306V5.13835C0.279306 2.78078 1.95045 0.810957 4.17052 0.352613L4.20051 0.346505C4.51074 0.284509 4.83153 0.251953 5.15984 0.251953H14.921C17.0988 0.251953 18.9454 1.68324 19.5727 3.65673L19.5796 3.67866C19.7238 4.13969 19.8015 4.62998 19.8015 5.13835V6.54996H19.7898V6.76717H0.267578Z" fill="#DE2B33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.99219 6.75391L10.7959 9.2273H13.3965L11.2928 10.7562L12.0965 13.2296L9.99219 11.7007L7.88789 13.2296L8.69163 10.7562L6.58789 9.2273H9.18846L9.99219 6.75391Z" fill="black"/></g><defs><clipPath id="clip0_16445_44045"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Ghana</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44059)"><path d="M19.8109 13.2701C19.763 13.6868 19.7055 14.1035 19.6383 14.5201C19.5435 15.1128 19.4297 15.7044 19.2969 16.2947C18.9777 17.6229 17.6246 18.9768 16.2957 19.2959C14.2935 19.748 12.2486 19.9841 10.1961 20.0002H9.80547C8.26836 19.9892 6.73468 19.8534 5.21953 19.5943C4.71536 19.5084 4.21133 19.4089 3.70742 19.2959C3.6293 19.2772 3.55117 19.2549 3.47305 19.2295C2.22344 18.8182 1.00547 17.5455 0.703906 16.2947C0.625781 15.9494 0.554557 15.6036 0.490234 15.2572C0.405078 14.8018 0.331119 14.346 0.268359 13.89C-0.089453 11.3096 -0.089453 8.69203 0.268359 6.11153C0.330859 5.65502 0.404817 5.19929 0.490234 4.74434C0.554557 4.39721 0.625781 4.05099 0.703906 3.70567C1.01641 2.41036 2.31094 1.09395 3.6043 0.730673C3.63828 0.721298 3.67227 0.712704 3.70586 0.704501C4.25977 0.580282 4.81406 0.4726 5.36875 0.381454C8.9976 -0.219015 12.7085 -0.109703 16.2957 0.703329C17.6238 1.02247 18.9777 2.37716 19.2969 3.7045C19.4297 4.29513 19.5435 4.88666 19.6383 5.47911C19.7057 5.89578 19.7633 6.31244 19.8109 6.72911C20.0641 8.9021 20.0641 11.0971 19.8109 13.2701Z" fill="#007749"/><path d="M8.04883 10L0.490234 15.257C0.405078 14.8016 0.331119 14.3458 0.268359 13.8898C-0.089453 11.3093 -0.089453 8.69182 0.268359 6.11133C0.330859 5.65482 0.404817 5.19909 0.490234 4.74414L8.04883 10Z" fill="#FFB81C"/><path d="M5.85937 10.0008L0.268359 13.8898C-0.089453 11.3094 -0.089453 8.69182 0.268359 6.11133L5.85937 10.0008Z" fill="black"/><path d="M19.8102 6.7295H12.5445L3.60352 0.730673C3.6375 0.721298 3.67148 0.712704 3.70508 0.704501C4.25898 0.580282 4.81328 0.4726 5.36797 0.381454C8.99682 -0.219015 12.7077 -0.109703 16.2949 0.703329C17.623 1.02247 18.977 2.37716 19.2961 3.7045C19.4289 4.29513 19.5427 4.88666 19.6375 5.47911C19.705 5.89578 19.7625 6.31257 19.8102 6.7295Z" fill="#F2F2F2"/><path d="M19.6387 5.48028H12.9199L5.36914 0.381454C8.99799 -0.219015 12.7089 -0.109703 16.2961 0.703329C17.6242 1.02247 18.9781 2.37716 19.2973 3.7045C19.4301 4.29591 19.5439 4.88783 19.6387 5.48028Z" fill="#E03C31"/><path d="M19.8105 13.2695C19.7626 13.6862 19.7051 14.1029 19.6379 14.5195C19.5431 15.1122 19.4293 15.7038 19.2965 16.2941C18.9773 17.6223 17.6242 18.9762 16.2953 19.2953C14.2931 19.7474 12.2482 19.9836 10.1957 19.9996H9.80508C8.26797 19.9886 6.73429 19.8528 5.21914 19.5938C4.71497 19.5078 4.21094 19.4083 3.70703 19.2953C3.62891 19.2766 3.55078 19.2543 3.47266 19.2289L12.248 13.2695H19.8105Z" fill="#F2F2F2"/><path d="M19.6375 14.5195C19.5427 15.1122 19.4289 15.7038 19.2961 16.2941C18.977 17.6223 17.6238 18.9762 16.2949 19.2953C14.2927 19.7474 12.2478 19.9836 10.1953 19.9996H9.80469C8.26758 19.9886 6.7339 19.8528 5.21875 19.5938L12.6207 14.5195H19.6375Z" fill="#001489"/></g><defs><clipPath id="clip0_16445_44059"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>South Africa</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44045)"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267526 13.2832H19.7898V13.5004H19.778V14.912C19.778 17.6088 17.5914 19.7982 14.8975 19.7984H5.13639C4.80576 19.7984 4.48277 19.7654 4.17047 19.7025L4.14433 19.6972C2.41186 19.3385 1.01404 18.0592 0.484604 16.3936L0.477702 16.3717C0.333553 15.9107 0.255859 15.4204 0.255859 14.912V13.5004H0.267526V13.2832Z" fill="#007C52"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76758H19.7898V13.2828H0.267578V6.76758Z" fill="#FED934"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76717V6.54996H0.279306V5.13835C0.279306 2.78078 1.95045 0.810957 4.17052 0.352613L4.20051 0.346505C4.51074 0.284509 4.83153 0.251953 5.15984 0.251953H14.921C17.0988 0.251953 18.9454 1.68324 19.5727 3.65673L19.5796 3.67866C19.7238 4.13969 19.8015 4.62998 19.8015 5.13835V6.54996H19.7898V6.76717H0.267578Z" fill="#DE2B33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.99219 6.75391L10.7959 9.2273H13.3965L11.2928 10.7562L12.0965 13.2296L9.99219 11.7007L7.88789 13.2296L8.69163 10.7562L6.58789 9.2273H9.18846L9.99219 6.75391Z" fill="black"/></g><defs><clipPath id="clip0_16445_44045"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Ghana</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44059)"><path d="M19.8109 13.2701C19.763 13.6868 19.7055 14.1035 19.6383 14.5201C19.5435 15.1128 19.4297 15.7044 19.2969 16.2947C18.9777 17.6229 17.6246 18.9768 16.2957 19.2959C14.2935 19.748 12.2486 19.9841 10.1961 20.0002H9.80547C8.26836 19.9892 6.73468 19.8534 5.21953 19.5943C4.71536 19.5084 4.21133 19.4089 3.70742 19.2959C3.6293 19.2772 3.55117 19.2549 3.47305 19.2295C2.22344 18.8182 1.00547 17.5455 0.703906 16.2947C0.625781 15.9494 0.554557 15.6036 0.490234 15.2572C0.405078 14.8018 0.331119 14.346 0.268359 13.89C-0.089453 11.3096 -0.089453 8.69203 0.268359 6.11153C0.330859 5.65502 0.404817 5.19929 0.490234 4.74434C0.554557 4.39721 0.625781 4.05099 0.703906 3.70567C1.01641 2.41036 2.31094 1.09395 3.6043 0.730673C3.63828 0.721298 3.67227 0.712704 3.70586 0.704501C4.25977 0.580282 4.81406 0.4726 5.36875 0.381454C8.9976 -0.219015 12.7085 -0.109703 16.2957 0.703329C17.6238 1.02247 18.9777 2.37716 19.2969 3.7045C19.4297 4.29513 19.5435 4.88666 19.6383 5.47911C19.7057 5.89578 19.7633 6.31244 19.8109 6.72911C20.0641 8.9021 20.0641 11.0971 19.8109 13.2701Z" fill="#007749"/><path d="M8.04883 10L0.490234 15.257C0.405078 14.8016 0.331119 14.3458 0.268359 13.8898C-0.089453 11.3093 -0.089453 8.69182 0.268359 6.11133C0.330859 5.65482 0.404817 5.19909 0.490234 4.74414L8.04883 10Z" fill="#FFB81C"/><path d="M5.85937 10.0008L0.268359 13.8898C-0.089453 11.3094 -0.089453 8.69182 0.268359 6.11133L5.85937 10.0008Z" fill="black"/><path d="M19.8102 6.7295H12.5445L3.60352 0.730673C3.6375 0.721298 3.67148 0.712704 3.70508 0.704501C4.25898 0.580282 4.81328 0.4726 5.36797 0.381454C8.99682 -0.219015 12.7077 -0.109703 16.2949 0.703329C17.623 1.02247 18.977 2.37716 19.2961 3.7045C19.4289 4.29513 19.5427 4.88666 19.6375 5.47911C19.705 5.89578 19.7625 6.31257 19.8102 6.7295Z" fill="#F2F2F2"/><path d="M19.6387 5.48028H12.9199L5.36914 0.381454C8.99799 -0.219015 12.7089 -0.109703 16.2961 0.703329C17.6242 1.02247 18.9781 2.37716 19.2973 3.7045C19.4301 4.29591 19.5439 4.88783 19.6387 5.48028Z" fill="#E03C31"/><path d="M19.8105 13.2695C19.7626 13.6862 19.7051 14.1029 19.6379 14.5195C19.5431 15.1122 19.4293 15.7038 19.2965 16.2941C18.9773 17.6223 17.6242 18.9762 16.2953 19.2953C14.2931 19.7474 12.2482 19.9836 10.1957 19.9996H9.80508C8.26797 19.9886 6.73429 19.8528 5.21914 19.5938C4.71497 19.5078 4.21094 19.4083 3.70703 19.2953C3.62891 19.2766 3.55078 19.2543 3.47266 19.2289L12.248 13.2695H19.8105Z" fill="#F2F2F2"/><path d="M19.6375 14.5195C19.5427 15.1122 19.4289 15.7038 19.2961 16.2941C18.977 17.6223 17.6238 18.9762 16.2949 19.2953C14.2927 19.7474 12.2478 19.9836 10.1953 19.9996H9.80469C8.26758 19.9886 6.7339 19.8528 5.21875 19.5938L12.6207 14.5195H19.6375Z" fill="#001489"/></g><defs><clipPath id="clip0_16445_44059"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>South Africa</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44045)"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267526 13.2832H19.7898V13.5004H19.778V14.912C19.778 17.6088 17.5914 19.7982 14.8975 19.7984H5.13639C4.80576 19.7984 4.48277 19.7654 4.17047 19.7025L4.14433 19.6972C2.41186 19.3385 1.01404 18.0592 0.484604 16.3936L0.477702 16.3717C0.333553 15.9107 0.255859 15.4204 0.255859 14.912V13.5004H0.267526V13.2832Z" fill="#007C52"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76758H19.7898V13.2828H0.267578V6.76758Z" fill="#FED934"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76717V6.54996H0.279306V5.13835C0.279306 2.78078 1.95045 0.810957 4.17052 0.352613L4.20051 0.346505C4.51074 0.284509 4.83153 0.251953 5.15984 0.251953H14.921C17.0988 0.251953 18.9454 1.68324 19.5727 3.65673L19.5796 3.67866C19.7238 4.13969 19.8015 4.62998 19.8015 5.13835V6.54996H19.7898V6.76717H0.267578Z" fill="#DE2B33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.99219 6.75391L10.7959 9.2273H13.3965L11.2928 10.7562L12.0965 13.2296L9.99219 11.7007L7.88789 13.2296L8.69163 10.7562L6.58789 9.2273H9.18846L9.99219 6.75391Z" fill="black"/></g><defs><clipPath id="clip0_16445_44045"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Ghana</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44059)"><path d="M19.8109 13.2701C19.763 13.6868 19.7055 14.1035 19.6383 14.5201C19.5435 15.1128 19.4297 15.7044 19.2969 16.2947C18.9777 17.6229 17.6246 18.9768 16.2957 19.2959C14.2935 19.748 12.2486 19.9841 10.1961 20.0002H9.80547C8.26836 19.9892 6.73468 19.8534 5.21953 19.5943C4.71536 19.5084 4.21133 19.4089 3.70742 19.2959C3.6293 19.2772 3.55117 19.2549 3.47305 19.2295C2.22344 18.8182 1.00547 17.5455 0.703906 16.2947C0.625781 15.9494 0.554557 15.6036 0.490234 15.2572C0.405078 14.8018 0.331119 14.346 0.268359 13.89C-0.089453 11.3096 -0.089453 8.69203 0.268359 6.11153C0.330859 5.65502 0.404817 5.19929 0.490234 4.74434C0.554557 4.39721 0.625781 4.05099 0.703906 3.70567C1.01641 2.41036 2.31094 1.09395 3.6043 0.730673C3.63828 0.721298 3.67227 0.712704 3.70586 0.704501C4.25977 0.580282 4.81406 0.4726 5.36875 0.381454C8.9976 -0.219015 12.7085 -0.109703 16.2957 0.703329C17.6238 1.02247 18.9777 2.37716 19.2969 3.7045C19.4297 4.29513 19.5435 4.88666 19.6383 5.47911C19.7057 5.89578 19.7633 6.31244 19.8109 6.72911C20.0641 8.9021 20.0641 11.0971 19.8109 13.2701Z" fill="#007749"/><path d="M8.04883 10L0.490234 15.257C0.405078 14.8016 0.331119 14.3458 0.268359 13.8898C-0.089453 11.3093 -0.089453 8.69182 0.268359 6.11133C0.330859 5.65482 0.404817 5.19909 0.490234 4.74414L8.04883 10Z" fill="#FFB81C"/><path d="M5.85937 10.0008L0.268359 13.8898C-0.089453 11.3094 -0.089453 8.69182 0.268359 6.11133L5.85937 10.0008Z" fill="black"/><path d="M19.8102 6.7295H12.5445L3.60352 0.730673C3.6375 0.721298 3.67148 0.712704 3.70508 0.704501C4.25898 0.580282 4.81328 0.4726 5.36797 0.381454C8.99682 -0.219015 12.7077 -0.109703 16.2949 0.703329C17.623 1.02247 18.977 2.37716 19.2961 3.7045C19.4289 4.29513 19.5427 4.88666 19.6375 5.47911C19.705 5.89578 19.7625 6.31257 19.8102 6.7295Z" fill="#F2F2F2"/><path d="M19.6387 5.48028H12.9199L5.36914 0.381454C8.99799 -0.219015 12.7089 -0.109703 16.2961 0.703329C17.6242 1.02247 18.9781 2.37716 19.2973 3.7045C19.4301 4.29591 19.5439 4.88783 19.6387 5.48028Z" fill="#E03C31"/><path d="M19.8105 13.2695C19.7626 13.6862 19.7051 14.1029 19.6379 14.5195C19.5431 15.1122 19.4293 15.7038 19.2965 16.2941C18.9773 17.6223 17.6242 18.9762 16.2953 19.2953C14.2931 19.7474 12.2482 19.9836 10.1957 19.9996H9.80508C8.26797 19.9886 6.73429 19.8528 5.21914 19.5938C4.71497 19.5078 4.21094 19.4083 3.70703 19.2953C3.62891 19.2766 3.55078 19.2543 3.47266 19.2289L12.248 13.2695H19.8105Z" fill="#F2F2F2"/><path d="M19.6375 14.5195C19.5427 15.1122 19.4289 15.7038 19.2961 16.2941C18.977 17.6223 17.6238 18.9762 16.2949 19.2953C14.2927 19.7474 12.2478 19.9836 10.1953 19.9996H9.80469C8.26758 19.9886 6.7339 19.8528 5.21875 19.5938L12.6207 14.5195H19.6375Z" fill="#001489"/></g><defs><clipPath id="clip0_16445_44059"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>South Africa</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44045)"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267526 13.2832H19.7898V13.5004H19.778V14.912C19.778 17.6088 17.5914 19.7982 14.8975 19.7984H5.13639C4.80576 19.7984 4.48277 19.7654 4.17047 19.7025L4.14433 19.6972C2.41186 19.3385 1.01404 18.0592 0.484604 16.3936L0.477702 16.3717C0.333553 15.9107 0.255859 15.4204 0.255859 14.912V13.5004H0.267526V13.2832Z" fill="#007C52"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76758H19.7898V13.2828H0.267578V6.76758Z" fill="#FED934"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76717V6.54996H0.279306V5.13835C0.279306 2.78078 1.95045 0.810957 4.17052 0.352613L4.20051 0.346505C4.51074 0.284509 4.83153 0.251953 5.15984 0.251953H14.921C17.0988 0.251953 18.9454 1.68324 19.5727 3.65673L19.5796 3.67866C19.7238 4.13969 19.8015 4.62998 19.8015 5.13835V6.54996H19.7898V6.76717H0.267578Z" fill="#DE2B33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.99219 6.75391L10.7959 9.2273H13.3965L11.2928 10.7562L12.0965 13.2296L9.99219 11.7007L7.88789 13.2296L8.69163 10.7562L6.58789 9.2273H9.18846L9.99219 6.75391Z" fill="black"/></g><defs><clipPath id="clip0_16445_44045"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Ghana</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44059)"><path d="M19.8109 13.2701C19.763 13.6868 19.7055 14.1035 19.6383 14.5201C19.5435 15.1128 19.4297 15.7044 19.2969 16.2947C18.9777 17.6229 17.6246 18.9768 16.2957 19.2959C14.2935 19.748 12.2486 19.9841 10.1961 20.0002H9.80547C8.26836 19.9892 6.73468 19.8534 5.21953 19.5943C4.71536 19.5084 4.21133 19.4089 3.70742 19.2959C3.6293 19.2772 3.55117 19.2549 3.47305 19.2295C2.22344 18.8182 1.00547 17.5455 0.703906 16.2947C0.625781 15.9494 0.554557 15.6036 0.490234 15.2572C0.405078 14.8018 0.331119 14.346 0.268359 13.89C-0.089453 11.3096 -0.089453 8.69203 0.268359 6.11153C0.330859 5.65502 0.404817 5.19929 0.490234 4.74434C0.554557 4.39721 0.625781 4.05099 0.703906 3.70567C1.01641 2.41036 2.31094 1.09395 3.6043 0.730673C3.63828 0.721298 3.67227 0.712704 3.70586 0.704501C4.25977 0.580282 4.81406 0.4726 5.36875 0.381454C8.9976 -0.219015 12.7085 -0.109703 16.2957 0.703329C17.6238 1.02247 18.9777 2.37716 19.2969 3.7045C19.4297 4.29513 19.5435 4.88666 19.6383 5.47911C19.7057 5.89578 19.7633 6.31244 19.8109 6.72911C20.0641 8.9021 20.0641 11.0971 19.8109 13.2701Z" fill="#007749"/><path d="M8.04883 10L0.490234 15.257C0.405078 14.8016 0.331119 14.3458 0.268359 13.8898C-0.089453 11.3093 -0.089453 8.69182 0.268359 6.11133C0.330859 5.65482 0.404817 5.19909 0.490234 4.74414L8.04883 10Z" fill="#FFB81C"/><path d="M5.85937 10.0008L0.268359 13.8898C-0.089453 11.3094 -0.089453 8.69182 0.268359 6.11133L5.85937 10.0008Z" fill="black"/><path d="M19.8102 6.7295H12.5445L3.60352 0.730673C3.6375 0.721298 3.67148 0.712704 3.70508 0.704501C4.25898 0.580282 4.81328 0.4726 5.36797 0.381454C8.99682 -0.219015 12.7077 -0.109703 16.2949 0.703329C17.623 1.02247 18.977 2.37716 19.2961 3.7045C19.4289 4.29513 19.5427 4.88666 19.6375 5.47911C19.705 5.89578 19.7625 6.31257 19.8102 6.7295Z" fill="#F2F2F2"/><path d="M19.6387 5.48028H12.9199L5.36914 0.381454C8.99799 -0.219015 12.7089 -0.109703 16.2961 0.703329C17.6242 1.02247 18.9781 2.37716 19.2973 3.7045C19.4301 4.29591 19.5439 4.88783 19.6387 5.48028Z" fill="#E03C31"/><path d="M19.8105 13.2695C19.7626 13.6862 19.7051 14.1029 19.6379 14.5195C19.5431 15.1122 19.4293 15.7038 19.2965 16.2941C18.9773 17.6223 17.6242 18.9762 16.2953 19.2953C14.2931 19.7474 12.2482 19.9836 10.1957 19.9996H9.80508C8.26797 19.9886 6.73429 19.8528 5.21914 19.5938C4.71497 19.5078 4.21094 19.4083 3.70703 19.2953C3.62891 19.2766 3.55078 19.2543 3.47266 19.2289L12.248 13.2695H19.8105Z" fill="#F2F2F2"/><path d="M19.6375 14.5195C19.5427 15.1122 19.4289 15.7038 19.2961 16.2941C18.977 17.6223 17.6238 18.9762 16.2949 19.2953C14.2927 19.7474 12.2478 19.9836 10.1953 19.9996H9.80469C8.26758 19.9886 6.7339 19.8528 5.21875 19.5938L12.6207 14.5195H19.6375Z" fill="#001489"/></g><defs><clipPath id="clip0_16445_44059"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>South Africa</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44045)"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267526 13.2832H19.7898V13.5004H19.778V14.912C19.778 17.6088 17.5914 19.7982 14.8975 19.7984H5.13639C4.80576 19.7984 4.48277 19.7654 4.17047 19.7025L4.14433 19.6972C2.41186 19.3385 1.01404 18.0592 0.484604 16.3936L0.477702 16.3717C0.333553 15.9107 0.255859 15.4204 0.255859 14.912V13.5004H0.267526V13.2832Z" fill="#007C52"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76758H19.7898V13.2828H0.267578V6.76758Z" fill="#FED934"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76717V6.54996H0.279306V5.13835C0.279306 2.78078 1.95045 0.810957 4.17052 0.352613L4.20051 0.346505C4.51074 0.284509 4.83153 0.251953 5.15984 0.251953H14.921C17.0988 0.251953 18.9454 1.68324 19.5727 3.65673L19.5796 3.67866C19.7238 4.13969 19.8015 4.62998 19.8015 5.13835V6.54996H19.7898V6.76717H0.267578Z" fill="#DE2B33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.99219 6.75391L10.7959 9.2273H13.3965L11.2928 10.7562L12.0965 13.2296L9.99219 11.7007L7.88789 13.2296L8.69163 10.7562L6.58789 9.2273H9.18846L9.99219 6.75391Z" fill="black"/></g><defs><clipPath id="clip0_16445_44045"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Ghana</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44059)"><path d="M19.8109 13.2701C19.763 13.6868 19.7055 14.1035 19.6383 14.5201C19.5435 15.1128 19.4297 15.7044 19.2969 16.2947C18.9777 17.6229 17.6246 18.9768 16.2957 19.2959C14.2935 19.748 12.2486 19.9841 10.1961 20.0002H9.80547C8.26836 19.9892 6.73468 19.8534 5.21953 19.5943C4.71536 19.5084 4.21133 19.4089 3.70742 19.2959C3.6293 19.2772 3.55117 19.2549 3.47305 19.2295C2.22344 18.8182 1.00547 17.5455 0.703906 16.2947C0.625781 15.9494 0.554557 15.6036 0.490234 15.2572C0.405078 14.8018 0.331119 14.346 0.268359 13.89C-0.089453 11.3096 -0.089453 8.69203 0.268359 6.11153C0.330859 5.65502 0.404817 5.19929 0.490234 4.74434C0.554557 4.39721 0.625781 4.05099 0.703906 3.70567C1.01641 2.41036 2.31094 1.09395 3.6043 0.730673C3.63828 0.721298 3.67227 0.712704 3.70586 0.704501C4.25977 0.580282 4.81406 0.4726 5.36875 0.381454C8.9976 -0.219015 12.7085 -0.109703 16.2957 0.703329C17.6238 1.02247 18.9777 2.37716 19.2969 3.7045C19.4297 4.29513 19.5435 4.88666 19.6383 5.47911C19.7057 5.89578 19.7633 6.31244 19.8109 6.72911C20.0641 8.9021 20.0641 11.0971 19.8109 13.2701Z" fill="#007749"/><path d="M8.04883 10L0.490234 15.257C0.405078 14.8016 0.331119 14.3458 0.268359 13.8898C-0.089453 11.3093 -0.089453 8.69182 0.268359 6.11133C0.330859 5.65482 0.404817 5.19909 0.490234 4.74414L8.04883 10Z" fill="#FFB81C"/><path d="M5.85937 10.0008L0.268359 13.8898C-0.089453 11.3094 -0.089453 8.69182 0.268359 6.11133L5.85937 10.0008Z" fill="black"/><path d="M19.8102 6.7295H12.5445L3.60352 0.730673C3.6375 0.721298 3.67148 0.712704 3.70508 0.704501C4.25898 0.580282 4.81328 0.4726 5.36797 0.381454C8.99682 -0.219015 12.7077 -0.109703 16.2949 0.703329C17.623 1.02247 18.977 2.37716 19.2961 3.7045C19.4289 4.29513 19.5427 4.88666 19.6375 5.47911C19.705 5.89578 19.7625 6.31257 19.8102 6.7295Z" fill="#F2F2F2"/><path d="M19.6387 5.48028H12.9199L5.36914 0.381454C8.99799 -0.219015 12.7089 -0.109703 16.2961 0.703329C17.6242 1.02247 18.9781 2.37716 19.2973 3.7045C19.4301 4.29591 19.5439 4.88783 19.6387 5.48028Z" fill="#E03C31"/><path d="M19.8105 13.2695C19.7626 13.6862 19.7051 14.1029 19.6379 14.5195C19.5431 15.1122 19.4293 15.7038 19.2965 16.2941C18.9773 17.6223 17.6242 18.9762 16.2953 19.2953C14.2931 19.7474 12.2482 19.9836 10.1957 19.9996H9.80508C8.26797 19.9886 6.73429 19.8528 5.21914 19.5938C4.71497 19.5078 4.21094 19.4083 3.70703 19.2953C3.62891 19.2766 3.55078 19.2543 3.47266 19.2289L12.248 13.2695H19.8105Z" fill="#F2F2F2"/><path d="M19.6375 14.5195C19.5427 15.1122 19.4289 15.7038 19.2961 16.2941C18.977 17.6223 17.6238 18.9762 16.2949 19.2953C14.2927 19.7474 12.2478 19.9836 10.1953 19.9996H9.80469C8.26758 19.9886 6.7339 19.8528 5.21875 19.5938L12.6207 14.5195H19.6375Z" fill="#001489"/></g><defs><clipPath id="clip0_16445_44059"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>South Africa</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44045)"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267526 13.2832H19.7898V13.5004H19.778V14.912C19.778 17.6088 17.5914 19.7982 14.8975 19.7984H5.13639C4.80576 19.7984 4.48277 19.7654 4.17047 19.7025L4.14433 19.6972C2.41186 19.3385 1.01404 18.0592 0.484604 16.3936L0.477702 16.3717C0.333553 15.9107 0.255859 15.4204 0.255859 14.912V13.5004H0.267526V13.2832Z" fill="#007C52"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76758H19.7898V13.2828H0.267578V6.76758Z" fill="#FED934"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.267578 6.76717V6.54996H0.279306V5.13835C0.279306 2.78078 1.95045 0.810957 4.17052 0.352613L4.20051 0.346505C4.51074 0.284509 4.83153 0.251953 5.15984 0.251953H14.921C17.0988 0.251953 18.9454 1.68324 19.5727 3.65673L19.5796 3.67866C19.7238 4.13969 19.8015 4.62998 19.8015 5.13835V6.54996H19.7898V6.76717H0.267578Z" fill="#DE2B33"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.99219 6.75391L10.7959 9.2273H13.3965L11.2928 10.7562L12.0965 13.2296L9.99219 11.7007L7.88789 13.2296L8.69163 10.7562L6.58789 9.2273H9.18846L9.99219 6.75391Z" fill="black"/></g><defs><clipPath id="clip0_16445_44045"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Ghana</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16445_44059)"><path d="M19.8109 13.2701C19.763 13.6868 19.7055 14.1035 19.6383 14.5201C19.5435 15.1128 19.4297 15.7044 19.2969 16.2947C18.9777 17.6229 17.6246 18.9768 16.2957 19.2959C14.2935 19.748 12.2486 19.9841 10.1961 20.0002H9.80547C8.26836 19.9892 6.73468 19.8534 5.21953 19.5943C4.71536 19.5084 4.21133 19.4089 3.70742 19.2959C3.6293 19.2772 3.55117 19.2549 3.47305 19.2295C2.22344 18.8182 1.00547 17.5455 0.703906 16.2947C0.625781 15.9494 0.554557 15.6036 0.490234 15.2572C0.405078 14.8018 0.331119 14.346 0.268359 13.89C-0.089453 11.3096 -0.089453 8.69203 0.268359 6.11153C0.330859 5.65502 0.404817 5.19929 0.490234 4.74434C0.554557 4.39721 0.625781 4.05099 0.703906 3.70567C1.01641 2.41036 2.31094 1.09395 3.6043 0.730673C3.63828 0.721298 3.67227 0.712704 3.70586 0.704501C4.25977 0.580282 4.81406 0.4726 5.36875 0.381454C8.9976 -0.219015 12.7085 -0.109703 16.2957 0.703329C17.6238 1.02247 18.9777 2.37716 19.2969 3.7045C19.4297 4.29513 19.5435 4.88666 19.6383 5.47911C19.7057 5.89578 19.7633 6.31244 19.8109 6.72911C20.0641 8.9021 20.0641 11.0971 19.8109 13.2701Z" fill="#007749"/><path d="M8.04883 10L0.490234 15.257C0.405078 14.8016 0.331119 14.3458 0.268359 13.8898C-0.089453 11.3093 -0.089453 8.69182 0.268359 6.11133C0.330859 5.65482 0.404817 5.19909 0.490234 4.74414L8.04883 10Z" fill="#FFB81C"/><path d="M5.85937 10.0008L0.268359 13.8898C-0.089453 11.3094 -0.089453 8.69182 0.268359 6.11133L5.85937 10.0008Z" fill="black"/><path d="M19.8102 6.7295H12.5445L3.60352 0.730673C3.6375 0.721298 3.67148 0.712704 3.70508 0.704501C4.25898 0.580282 4.81328 0.4726 5.36797 0.381454C8.99682 -0.219015 12.7077 -0.109703 16.2949 0.703329C17.623 1.02247 18.977 2.37716 19.2961 3.7045C19.4289 4.29513 19.5427 4.88666 19.6375 5.47911C19.705 5.89578 19.7625 6.31257 19.8102 6.7295Z" fill="#F2F2F2"/><path d="M19.6387 5.48028H12.9199L5.36914 0.381454C8.99799 -0.219015 12.7089 -0.109703 16.2961 0.703329C17.6242 1.02247 18.9781 2.37716 19.2973 3.7045C19.4301 4.29591 19.5439 4.88783 19.6387 5.48028Z" fill="#E03C31"/><path d="M19.8105 13.2695C19.7626 13.6862 19.7051 14.1029 19.6379 14.5195C19.5431 15.1122 19.4293 15.7038 19.2965 16.2941C18.9773 17.6223 17.6242 18.9762 16.2953 19.2953C14.2931 19.7474 12.2482 19.9836 10.1957 19.9996H9.80508C8.26797 19.9886 6.73429 19.8528 5.21914 19.5938C4.71497 19.5078 4.21094 19.4083 3.70703 19.2953C3.62891 19.2766 3.55078 19.2543 3.47266 19.2289L12.248 13.2695H19.8105Z" fill="#F2F2F2"/><path d="M19.6375 14.5195C19.5427 15.1122 19.4289 15.7038 19.2961 16.2941C18.977 17.6223 17.6238 18.9762 16.2949 19.2953C14.2927 19.7474 12.2478 19.9836 10.1953 19.9996H9.80469C8.26758 19.9886 6.7339 19.8528 5.21875 19.5938L12.6207 14.5195H19.6375Z" fill="#001489"/></g><defs><clipPath id="clip0_16445_44059"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>South Africa</p>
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
                                            <div className='img-box'>
                                                <Image src={Music01} alt=""></Image>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Music</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <Image src={Music02} alt=""></Image>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Business</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <Image src={Music03} alt=""></Image>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Comedy</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <Image src={Music04} alt=""></Image>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Theater</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <Image src={Music05} alt=""></Image>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Dance</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <Image src={Music06} alt=""></Image>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Meetup</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <Image src={Music07} alt=""></Image>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Night Owl</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <Image src={Music08} alt=""></Image>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Pets</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box border-0 d-flex justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <Image src={Music09} alt=""></Image>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Party</p>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <Form.Check aria-label="option 1" />
                                        </div>
                                    </div>
                                    <div className='form-list-box d-flex border-0 justify-content-between gap-2 align-items-center position-relative'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <Image src={Music10} alt=""></Image>
                                            </div>
                                            <div className='name-box'>
                                                <p className='m-0 p-0'>Sports</p>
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
                      <div className="bus-sorting-options-list">
                        <div className="bus-sorting-options-list-item mb-0">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">All</b>
                          </label>
                        </div>
                        <hr />
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Public Group/Event</b>
                          </label>
                        </div>
                        <div className="bus-sorting-options-list-item mb-0">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Privet Group/Event</b>
                          </label>
                        </div>
                        <hr />
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Paid Entry/Joining</b>
                          </label>
                        </div>
                        <div className="bus-sorting-options-list-item mb-0">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Free Entry/joining</b>
                          </label>
                        </div>
                        <hr />
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">On-Site Event</b>
                          </label>
                        </div>
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Virtual Event</b>
                          </label>
                        </div>
                      </div>
                    </div>

                  </Tab.Pane>
                  <Tab.Pane eventKey="six">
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
                            <b className="d-block">Entry Fee : Low to High</b>
                          </label>
                        </div>
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Entry Fee : High to Low</b>
                          </label>
                        </div>
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Distance : Nearby First</b>
                          </label>
                        </div>
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Distance : Nearby Last</b>
                          </label>
                        </div>
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Seats Available : Ascending</b>
                          </label>
                        </div>
                        <div className="bus-sorting-options-list-item">
                          <label>
                            <input type="radio" name="busradio" />
                            <b className="d-block">Seats Available : Desending</b>
                          </label>
                        </div>
                      </div>
                    </div>
                  </Tab.Pane>
                  <Tab.Pane eventKey="seven">
                    <div className="accordion-body p-4">
                      <div className="bus-filter-list">
                        <div className="bus-filter-list-item">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1">
                              <div className="d-flex align-items-center">
                                <p className="bus-dep-ttl">
                                  Show Verified Only
                                </p>
                              </div>
                            </div>
                            <div className="ms-auto">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bus-filter-list-item">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1">
                              <div className="d-flex align-items-center">
                                <p className="bus-dep-ttl">
                                  Seats Available
                                </p>
                              </div>
                            </div>
                            <div className="ms-auto">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bus-filter-list-item">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1">
                              <div className="d-flex align-items-center">
                                <p className="bus-dep-ttl">
                                  Include events with Waitlist
                                </p>
                              </div>
                            </div>
                            <div className="ms-auto">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  value=""
                                />
                              </div>
                            </div>
                          </div>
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
          <button className="btn btn-primary btn-light">Clear All</button>
            <button className="btn btn-primary ">Show Busses (23)</button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default BusFiltersModal;
