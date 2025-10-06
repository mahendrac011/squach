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
                      <option>Low On Stock Price</option>
                      <option value="1">Low On Stock Price</option>
                      <option value="2">Low On Stock Price</option>
                    </Form.Select>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="form-group mb-24">
                    <Form.Label>Select booking range</Form.Label>
                    <ul className="list-discount-days d-flex align-items-center gap-1 justify-content-between list-unstyled p-0 m-0">
                      <li><span className="active-day">70%</span></li>
                      <li><span>75%</span></li>
                      <li><span>80%</span></li>
                      <li><span>85%</span></li>
                      <li><span>90%</span></li>
                      <li><span>95%</span></li>
                    </ul>
                    <p className="m-0 p-0 pt-1">Prices will take effect when 70% of your total capacity will be booked.</p>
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
                      <h6>Has a start date</h6>
                      <p>you can select a date ie: 1 or 2 days before your scheduled event date to vary your prices.</p>
                    </div>
                    <div className="right-box">
                      <Form.Group
                        className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2"
                        controlId="exampleForm.ControlTextarea1"
                      >
                        <Form.Label className="d-none">
                        </Form.Label>
                        <Form.Check type="switch" id="custom-switch" label="" />
                      </Form.Group>
                    </div>
                  </div>
                </div>


                <div className="col-md-12">
                  <div className="ordinators-sec group-setting-sec d-flex align-items-center justify-content-between gap-2 mb-4">
                    <div className="text-box w-100">
                      <div className="btn-prise mt-0 w-100  mw-100">
                        <h5 className="mb-2">Start offer before</h5>
                        <span className="w-100">50</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4">
                    <div className="text-box">
                      <h6>Set Time Dusration</h6>
                      <p>the offer/variation will only active to your specified time during the selected days.</p>
                    </div>
                    <div className="right-box">
                      <Form.Group
                        className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2"
                        controlId="exampleForm.ControlTextarea1"
                      >
                        <Form.Label className="d-none">
                        </Form.Label>
                        <Form.Check type="switch" id="custom-switch" label="" />
                      </Form.Group>
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4">
                    <div className="text-box">
                      <h6>Associate seat count</h6>
                      <p>if you want to set seat limit for this offer/variation like this offer will be valid for 20 seats only.</p>
                    </div>
                    <div className="right-box">
                      <Form.Group
                        className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2"
                        controlId="exampleForm.ControlTextarea1"
                      >
                        <Form.Label className="d-none">
                        </Form.Label>
                        <Form.Check type="switch" id="custom-switch" label="" />
                      </Form.Group>
                    </div>
                  </div>
                </div>

              </div>
            </div>

           <div className="col-md-6">
              <div className="pt-4 box-card p-24 right-price-variation-sec mb-4">
                 <div className="heading-price-vari">
                    <h3 className="d-flex align-items-center gap-2">Ground Floor <span className="text-price-vari text-purple fw-normal">(Floor 1)</span></h3>
                 </div>
                 <div className="price-card d-flex align-items-center justify-content-between gap-2">
                    <div className="price-left-card">
                        <h4>Classic</h4>
                        <p className="m-0">4 Rows | 60 Seats</p>
                    </div>
                    <div className="price-right-card d-flex gap-2 align-items-center">
                        <p className="text-center">$140 <span className="d-block">Regular Price</span></p>
                        <span className="d-block price-box">$135</span>
                    </div>
                 </div>
                 <div className="price-card d-flex align-items-center justify-content-between gap-2">
                    <div className="price-left-card">
                        <h4>Executive</h4>
                        <p className="m-0">2 Rows | 30 Seats</p>
                    </div>
                    <div className="price-right-card d-flex gap-2 align-items-center">
                        <p className="text-center">$190 <span className="d-block">Regular Price</span></p>
                        <span className="d-block price-box">$180</span>
                    </div>
                 </div>
                 <div className="price-card d-flex align-items-center justify-content-between gap-2">
                    <div className="price-left-card">
                        <h4>Premium</h4>
                        <p className="m-0">2 Rows | 30 Seats</p>
                    </div>
                    <div className="price-right-card d-flex gap-2 align-items-center">
                        <p className="text-center">$220 <span className="d-block">Regular Price</span></p>
                        <span className="d-block price-box">$200</span>
                    </div>
                 </div>
                 <div className="price-card d-flex align-items-center justify-content-between gap-2 mb-0">
                    <div className="price-left-card">
                        <h4>Front Seat</h4>
                        <p className="m-0">2 Rows | 20 Seats</p>
                    </div>
                    <div className="price-right-card d-flex gap-2 align-items-center">
                        <p className="text-center">$320 <span className="d-block">Regular Price</span></p>
                        <span className="d-block price-box">$300</span>
                    </div>
                 </div>
              </div>
              <div className="pt-4 box-card p-24 right-price-variation-sec mb-4">
                 <div className="heading-price-vari">
                    <h3 className="d-flex align-items-center gap-2">Balcony <span className="text-price-vari text-purple fw-normal">(Floor 2)</span></h3>
                 </div>
                 <div className="price-card d-flex align-items-center justify-content-between gap-2">
                    <div className="price-left-card">
                        <h4>VIP</h4>
                        <p className="m-0">2 Rows | 18 Seats</p>
                    </div>
                    <div className="price-right-card d-flex gap-2 align-items-center">
                        <p className="text-center">$240 <span className="d-block">Regular Price</span></p>
                        <span className="d-block price-box">$230</span>
                    </div>
                 </div>
                 <div className="price-card d-flex align-items-center justify-content-between gap-2 mb-0">
                    <div className="price-left-card">
                        <h4>VVIP</h4>
                        <p className="m-0">2 Rows | 12 Seats</p>
                    </div>
                    <div className="price-right-card d-flex gap-2 align-items-center">
                        <p className="text-center">$350 <span className="d-block">Regular Price</span></p>
                        <span className="d-block price-box">$330</span>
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
