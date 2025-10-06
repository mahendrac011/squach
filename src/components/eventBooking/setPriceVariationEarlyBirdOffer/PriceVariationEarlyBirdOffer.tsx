"use client";
import Link from "next/link";
import React, { useState, useRef } from "react";
import { Form, Dropdown } from "react-bootstrap";
import { DateRangePicker, DatePicker } from "rsuite";
import "rsuite/dist/rsuite.min.css";

const PriceVariationEarlyBirdOffer = () => {
  const [time1, setTime1] = useState<Date | null>(null);
  const [time2, setTime2] = useState<Date | null>(null);

  const timePickerRef = useRef<HTMLDivElement>(null);
  const rangePickerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="price-early-offer-sec date-time-scheduling-sec pt-4 basic-info-sec form-box-sec">
      <div className="inner-info-sec">
        <Form className="position-relative">
          <div className="row">
            <div className="col-md-6">
              <div className="left-box row">
                <div className="col-md-12">
                  <div className="form-group mb-24">
                    <Form.Label>Price Variation type</Form.Label>
                    <Form.Select aria-label="Event Type">
                      <option>Early Bird Price</option>
                      <option value="1">Early Bird Price</option>
                      <option value="2">Early Bird Price</option>
                    </Form.Select>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="form-group mb-24">
                    <div
                      ref={rangePickerRef}
                      style={{ display: "block" }}
                      className=" time-date-picker-bg w-100"
                    >
                      <Form.Label className="d-block">Start Date</Form.Label>
                      <DatePicker
                        placeholder="Select Date"
                        className=" date-time-picker"
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4">
                    <div className="text-box">
                      <h6>Has an end Date</h6>
                      <p>
                        the offer/price variation will only be applicable till
                        date selected bellow from the starting date.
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
                </div>

                <div className="col-md-12">
                  <div className="form-group mb-24">
                    <div
                      ref={rangePickerRef}
                      style={{ display: "block" }}
                      className=" time-date-picker-bg w-100"
                    >
                      <Form.Label className="d-block">
                        Offer End date
                      </Form.Label>
                      <DatePicker
                        placeholder="Select Date"
                        className=" date-time-picker w-100"
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4">
                    <div className="text-box">
                      <h6>Set Time Dusration</h6>
                      <p>
                        the offer/variation will only active to your specified
                        time during the selected days.
                      </p>
                    </div>
                    <div className="right-box">
                      <Form.Group
                        className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2"
                        controlId="exampleForm.ControlTextarea1"
                      >
                        <Form.Label className="d-none"></Form.Label>
                        <Form.Check
                          type="switch"
                          id="custom-switch"
                          label=""
                          checked
                        />
                      </Form.Group>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="d-flex align-items-end gap-3 justify-content-between w-100 mb-24">
                    <div
                      className="form-group time-date-picker-bg w-100"
                      ref={timePickerRef}
                    >
                      <Form.Label className="d-block">From</Form.Label>
                      <DatePicker
                        className="w-100 date-time-picker "
                        format="HH:mm:ss"
                        value={time1}
                        placeholder="-- : -- --"
                        allowClear={false}
                        showHour
                        showMinute
                        showSecond
                        onChange={(value) => setTime1(value)}
                        shouldDisableHour={(hour) => hour < 8 || hour > 18}
                        shouldDisableMinute={(minute) => minute % 15 !== 0}
                        shouldDisableSecond={(second) => second % 30 !== 0}
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="d-flex align-items-end gap-3 justify-content-between mb-24">
                    <div
                      className="form-group time-date-picker-bg w-100"
                      ref={timePickerRef}
                    >
                      <Form.Label className="d-block">To</Form.Label>
                      <DatePicker
                        className="w-100 date-time-picker "
                        format="HH:mm:ss"
                        value={time2}
                        placeholder="-- : -- --"
                        allowClear={false}
                        showHour
                        showMinute
                        showSecond
                        onChange={(value) => setTime2(value)}
                        shouldDisableHour={(hour) => hour < 8 || hour > 18}
                        shouldDisableMinute={(minute) => minute % 15 !== 0}
                        shouldDisableSecond={(second) => second % 30 !== 0}
                      />
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4">
                    <div className="text-box">
                      <h6>Associate seat count</h6>
                      <p>
                        if you want to set seat limit for this offer/variation
                        like this offer will be valid for 20 seats only.
                      </p>
                    </div>
                    <div className="right-box">
                      <Form.Group
                        className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2"
                        controlId="exampleForm.ControlTextarea1"
                      >
                        <Form.Label className="d-none"></Form.Label>
                        <Form.Check
                          type="switch"
                          id="custom-switch"
                          label=""
                          checked
                        />
                      </Form.Group>
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="ordinators-sec group-setting-sec d-flex align-items-center justify-content-between gap-2 mb-4">
                    <div className="text-box w-100">
                      <div className="btn-prise mt-0 w-100  mw-100">
                        <h5 className="mb-2">Set Seat Count</h5>
                        <span className="w-100">50</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="pt-4 box-card p-24 right-price-variation-sec">
                 <div className="heading-price-vari">
                    <h3>Adjust Section pricing</h3>
                 </div>
                 <div className="price-card d-flex align-items-center justify-content-between gap-2">
                    <div className="price-left-card">
                        <h4>Couples Box</h4>
                        <p className="m-0">Section 1 | 40 Capacity</p>
                    </div>
                    <div className="price-right-card d-flex gap-2 align-items-center">
                        <p className="text-center">$69 <span className="d-block">Regular Price</span></p>
                        <span className="d-block price-box">$55</span>
                    </div>
                 </div>
                 <div className="price-card d-flex align-items-center justify-content-between gap-2">
                    <div className="price-left-card">
                        <h4>Female Box</h4>
                        <p className="m-0">Section 2 | 40 Capacity</p>
                    </div>
                    <div className="price-right-card d-flex gap-2 align-items-center">
                        <p className="text-center">$59 <span className="d-block">Regular Price</span></p>
                        <span className="d-block price-box">$55</span>
                    </div>
                 </div>
                 <div className="price-card d-flex align-items-center justify-content-between gap-2">
                    <div className="price-left-card">
                        <h4>Male box</h4>
                        <p className="m-0">Section 3 | 40 Capacity</p>
                    </div>
                    <div className="price-right-card d-flex gap-2 align-items-center">
                        <p className="text-center">$89 <span className="d-block">Regular Price</span></p>
                        <span className="d-block price-box">$80</span>
                    </div>
                 </div>
                 <div className="price-card d-flex align-items-center justify-content-between gap-2">
                    <div className="price-left-card">
                        <h4>Family box</h4>
                        <p className="m-0">Section 4 | 150 Capacity</p>
                    </div>
                    <div className="price-right-card d-flex gap-2 align-items-center">
                        <p className="text-center">$39 <span className="d-block">Regular Price</span></p>
                        <span className="d-block price-box">$35</span>
                    </div>
                 </div>
                 <div className="price-card d-flex align-items-center justify-content-between gap-2">
                    <div className="price-left-card">
                        <h4>Experience Box</h4>
                        <p className="m-0">Section 5 | 250 Capacity</p>
                    </div>
                    <div className="price-right-card d-flex gap-2 align-items-center">
                        <p className="text-center">$0 <span className="d-block">Regular Price</span></p>
                        <span className="d-block price-box">$0</span>
                    </div>
                 </div>
              </div>
            </div>


            <div className="col-md-12 mt-5 pb-4">
                <hr className="light-grey-border"/>
                <div className="d-flex align-items-center justify-content-end">
                    <Link href="" className="btn btn-primary">Save Preference</Link>
                </div>
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default PriceVariationEarlyBirdOffer;
