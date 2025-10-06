"use client";
import React, { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import DeleteIcon from "../../../../public/images/delete-icon-contact.svg";
import Image from 'next/image';
import Link from 'next/link';
import AddContactModal from './AddContactModal';
import DeleteContactModal from './DeleteContactModal';


const ContactsEmergency = () => {
  const [contacts, setContacts] = useState([
    { id: 1, name: "Robert Ale", relation: "Father" },
    { id: 2, name: "Jane Alexander", relation: "Mother" },
    { id: 3, name: "Arlene McCoy", relation: "Friend" },
    { id: 4, name: "Joshua Doe", relation: "Friend" },
    { id: 5, name: "Robert Alexander", relation: "Friend" },
  ]);

  //   const handleDelete = (id) => {
  //     setContacts(prev => prev.filter(contact => contact.id !== id));
  //   };
  const [showContacts, showAddContact] = useState(false);
  const [showDelete, showDeleteContact] = useState(false);
  return (
    <div className="booking-box px-3 ">
      {contacts.map((contact) => (
        <div key={contact.id} className="d-flex align-items-center justify-content-between border-bottom contact-names">
          <div className="d-flex align-items-center gap-2">
            <Form.Check type="checkbox" id={`contact-${contact.id}`} />
            <label htmlFor={`contact-${contact.id}`} className="mb-0 fw-medium">
              {contact.name} <span className="relation-name">({contact.relation})</span>
            </label>
          </div>
          <Link href="" onClick={() => showDeleteContact(true)}>
            <Image src={DeleteIcon} alt='Delete Icon' />
          </Link>
        </div>
      ))}
      <div className="row gap-0 gap-md-3 justify-content-center mt-2">
        <Button className="btn btn-primary btn-light fw-medium" onClick={() => showAddContact(true)}>
          + Add New Contact
        </Button>

        <Button
          className="btn btn-primary"
        >
          Send Alerts
        </Button>
      </div>
      <AddContactModal show={showContacts} handleClose={() => showAddContact(false)} />
      <DeleteContactModal show={showDelete} handleClose={() => showDeleteContact(false)} />
    </div>
  );
};

export default ContactsEmergency;
