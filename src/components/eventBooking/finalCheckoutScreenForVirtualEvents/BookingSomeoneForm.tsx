import LanguageSwitcher from "@/app/LanguageSwitcher";
import '../../../app/flags.css'
import Link from "next/link";
import React from "react";
import { Form } from "react-bootstrap";

const BookingSomeoneForm = () => {
  return (
    <div className="booking-from-sec box-card p-24 mt-4">
      <Form className="mt-0">
        <Form.Group className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2">
          <Form.Label className="d-block m-0">Booking for Someone Else</Form.Label>
          <Form.Check type="switch" id="custom-switch" label="" />
        </Form.Group>
        <Form.Group className="mb-3">
            <Form.Label className="d-none">Enter Full Nmae</Form.Label>
            <Form.Control placeholder="Enter Full Nmae"/>
        </Form.Group>
        <Form.Group className="mb-3">
            <div className="flag-box form-group mb-24">
                <Form.Label className='fw-mediam d-none'>Contact Number</Form.Label>
                <div className="d-flex border-outer">
                    <LanguageSwitcher />
                    <div className="flex-grow-1">
                    <Form.Control type="text" aria-describedby="" placeholder='1234567890' />
                    </div>
                </div>
            </div> 
        </Form.Group>
        <Form.Group className="mb-0">
            <Form.Label className="d-none">Enter Full Nmae</Form.Label>
            <Form.Control placeholder="john@email.com"/>
        </Form.Group>
      </Form>
    </div>
  );
};

export default BookingSomeoneForm;
