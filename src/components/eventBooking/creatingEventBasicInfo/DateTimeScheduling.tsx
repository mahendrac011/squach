"use client";
import React, { useState, useRef } from "react";
import { Form, Dropdown } from "react-bootstrap";
import { DateRangePicker, DatePicker } from "rsuite";
import "rsuite/dist/rsuite.min.css";

const DateTimeScheduling = () => {
  const [time1, setTime1] = useState<Date | null>(null);

  const timePickerRef = useRef<HTMLDivElement>(null);
  const rangePickerRef = useRef<HTMLDivElement>(null);


  return (
    <div className="date-time-scheduling-sec pt-4 basic-info-sec form-box-sec">
      <div className="inner-info-sec">
        <Form className="position-relative">
          <div className="row">
            {/* Left Section */}
            <div className="col-md-6">
              <div className="left-box row">
                {/* Event Type */}
                <div className="col-md-12">
                  <div className="form-group mb-24">
                    <Form.Label>Event Type</Form.Label>
                    <Form.Select aria-label="Event Type">
                      <option>One Time Event</option>
                      <option value="1">Recurring Event</option>
                      <option value="2">Custom Event</option>
                    </Form.Select>
                  </div>
                </div>

                {/* Duration */}
                <div className="col-md-12">
                  <div className="form-group mb-24">
                    <Form.Label>Duration</Form.Label>
                    <Form.Select aria-label="Duration">
                      <option>30 Minutes</option>
                      <option value="60">1 Hour</option>
                      <option value="90">1.5 Hours</option>
                    </Form.Select>
                  </div>
                </div>

                <div className="col-md-12">
                    <div className="d-flex align-items-end gap-3 justify-content-between">
                        <div ref={rangePickerRef} style={{ display: "block" }} className=" time-date-picker-bg">
                            <Form.Label className="d-block">Start Time</Form.Label>
                            <DatePicker placeholder="Select Date" className=" date-time-picker"/>
                        </div>
                        <div className="form-group time-date-picker-bg " ref={timePickerRef}>
                            <DatePicker className="w-100 date-time-picker " format="HH:mm:ss" value={time1} placeholder="-- : -- --" allowClear={false} showHour showMinute showSecond onChange={(value) => setTime1(value)} shouldDisableHour={(hour) => hour < 8 || hour > 18} shouldDisableMinute={(minute) => minute % 15 !== 0} shouldDisableSecond={(second) => second % 30 !== 0}/>
                        </div>
                    </div>
                </div>


              </div>
            </div>

            <div className="col-md-6 mb-0">
              <div className="pt-4 group-setting-sec">
                <div className="inner-group-setting">
                  <div className="ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4">
                    <div className="text-box">
                      <h6>Co-ordinators Collaboration</h6>
                      <p>
                        Group Co-ordinators can also initiate the discussion
                        thread and polls
                      </p>
                    </div>
                    <div className="right-box">
                      <Form.Group
                        className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2"
                        controlId="exampleForm.ControlTextarea1"
                      >
                        <Form.Label className="d-none">
                          Allow Multiple Selection
                        </Form.Label>
                        <Form.Check type="switch" id="custom-switch" label="" />
                      </Form.Group>
                    </div>
                  </div>
                  <div className="ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4">
                    <div className="text-box">
                      <h6>Member’s Collaboration</h6>
                      <p>
                        Group members can also initiate the discussion thread
                        and polls.
                      </p>
                    </div>
                    <div className="right-box">
                      <Form.Group
                        className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2"
                        controlId="exampleForm.ControlTextarea1"
                      >
                        <Form.Label className="d-none">
                          Allow Multiple Selection
                        </Form.Label>
                        <Form.Check
                          type="switch"
                          id="custom-switch"
                          label=""
                          checked
                        />
                      </Form.Group>
                    </div>
                  </div>
                  <div className="ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4">
                    <div className="text-box">
                      <h6>Approval before Sharing</h6>
                      <p>
                        Discussion threads or media needs to be approved by
                        admin or co-ordinates first before going public.
                      </p>
                    </div>
                    <div className="right-box">
                      <Form.Group
                        className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2"
                        controlId="exampleForm.ControlTextarea1"
                      >
                        <Form.Label className="d-none">
                          Allow Multiple Selection
                        </Form.Label>
                        <Form.Check type="switch" id="custom-switch" label="" />
                      </Form.Group>
                    </div>
                  </div>
                  <div className="ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4">
                    <div className="text-box">
                      <h6>Set Cooldown Time</h6>
                      <p>
                        Members need to wait before posting again after one
                        post.
                      </p>
                      <div className="btn-prise">
                        <h5>Set Cooldown Duration</h5>
                        <span>5 Min</span>
                      </div>
                    </div>
                    <div className="right-box">
                      <Form.Group
                        className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2"
                        controlId="exampleForm.ControlTextarea1"
                      >
                        <Form.Label className="d-none">
                          Allow Multiple Selection
                        </Form.Label>
                        <Form.Check type="switch" id="custom-switch" label="" />
                      </Form.Group>
                    </div>
                  </div>
                  <div className="ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4">
                    <div className="text-box">
                      <h6>Associate to Group</h6>
                      <p>is this event is associated to a group</p>
                    </div>
                    <div className="right-box">
                      <Form.Group
                        className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2"
                        controlId="exampleForm.ControlTextarea1"
                      >
                        <Form.Label className="d-none">
                          Allow Multiple Selection
                        </Form.Label>
                        <Form.Check type="switch" id="custom-switch" label="" />
                      </Form.Group>
                    </div>
                  </div>

                  <div className="form-group mb-24 dropdown-card-box">
                    <Form.Label>Select Group</Form.Label>
                    <Dropdown className="cust-dropdown-box">
                      <Dropdown.Toggle
                        id="dropdown-autoclose-true"
                        className=" bg-transparent border-0 p-0 m-0 d-flex align-items-center  justify-content-between w-100 gap-2"
                      >
                        <div className="left-text">
                          <h6>Unity Meetup Events</h6>
                          <span>Previously completed on 25-05-2024</span>
                        </div>
                        <span className="right-icons">
                          <svg
                            width="32"
                            height="32"
                            viewBox="0 0 32 32"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              y="32"
                              width="32"
                              height="32"
                              rx="16"
                              transform="rotate(-90 0 32)"
                              fill="white"
                            />
                            <path
                              d="M21 14L16 19L11 14"
                              stroke="black"
                              stroke-width="1.5"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </span>
                      </Dropdown.Toggle>

                      <Dropdown.Menu align="start" className="w-100">
                        <Dropdown.Item href="#/action-1">
                          <div className="d-flex align-items-center">
                            <div className="left-text">
                              <h6>Sitting Spaces</h6>
                              <span>
                                (multiple spaces with seats to choose from)
                              </span>
                            </div>
                          </div>
                        </Dropdown.Item>
                        <Dropdown.Item href="#/action-2">
                          <div className="d-flex align-items-center">
                            <div className="left-text">
                              <h6>Sitting Spaces</h6>
                              <span>
                                (multiple spaces with seats to choose from)
                              </span>
                            </div>
                          </div>
                        </Dropdown.Item>
                        <Dropdown.Item href="#/action-5">
                          <div className="d-flex align-items-center">
                            <div className="left-text">
                              <h6>Sitting Spaces</h6>
                              <span>
                                (multiple spaces with seats to choose from)
                              </span>
                            </div>
                          </div>
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default DateTimeScheduling;
