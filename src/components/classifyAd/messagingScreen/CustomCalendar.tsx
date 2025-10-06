"use client";

import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";

import dayjs from 'dayjs';
import weekday from 'dayjs/plugin/weekday';
import isoWeek from 'dayjs/plugin/isoWeek';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(weekday);
dayjs.extend(isoWeek);
dayjs.extend(isBetween);

const events = [
  { title: "Meetup event", from: "2025-04-17", to: "2025-04-19", color: "#c8f0e0" },
  { title: "Meetup event", from: "2025-04-24", to: "2025-04-24", color: "#fcdede" },
  { title: "Meetup event", from: "2025-04-28", to: "2025-04-30", color: "#cfd8f0" },
];

export default function CustomCalendar({ show, handleClose }) {
  const [currentMonth, setCurrentMonth] = useState(dayjs("2025-04-01"));

  const getDaysArray = () => {
    const start = currentMonth.startOf('month');
    const end = currentMonth.endOf('month');
    const days = [];

    const firstDayIndex = start.day() === 0 ? 6 : start.day() - 1;
    const prevMonth = currentMonth.subtract(1, 'month');
    const nextMonth = currentMonth.add(1, 'month');
    const daysInPrevMonth = prevMonth.daysInMonth();

    // Previous month tail
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const day = dayjs(`${prevMonth.format('YYYY-MM')}-${daysInPrevMonth - i}`);
      days.push({ day, isCurrentMonth: false });
    }

    // Current month days
    for (let d = 1; d <= end.date(); d++) {
      const day = dayjs(`${currentMonth.format('YYYY-MM')}-${String(d).padStart(2, '0')}`);
      days.push({ day, isCurrentMonth: true });
    }

    // Next month head to complete weeks
    const totalCells = Math.ceil(days.length / 7) * 7;
    for (let i = days.length; i < totalCells; i++) {
      const day = dayjs(`${nextMonth.format('YYYY-MM')}-${String(i - days.length + 1).padStart(2, '0')}`);
      days.push({ day, isCurrentMonth: false });
    }

    return days;
  };

  const getEventForDay = (day) => {
    if (!day) return null;
    return events.find(event =>
      day.isBetween(event.from, event.to, null, '[]')
    );
  };

  const renderCalendar = () => {
    const days = getDaysArray();
    return days.map(({ day, isCurrentMonth }, idx) => {
      const event = getEventForDay(day);
      const isToday = day && day.format('YYYY-MM-DD') === "2025-04-17";

      return (
        <div
          key={idx}
          className="calendat-text-date text-start position-relative"
          style={{
            height: '80px',
            backgroundColor: event?.color || '',
            fontSize: '12px',
            borderRadius: '5px',
            opacity: isCurrentMonth ? 1 : 0.5,
          }}
        >
          <div className="d-flex justify-content-between">
            <div className={`text-box ${isToday ? 'text-white bg-purple rounded-circle px-2' : ''}`}>
              {day.date()}
            </div>
          </div>

          {event && day.isSame(dayjs(event.from), 'day') && (
            <div
              className="position-absolute"
              style={{
                top: '25px',
                left: '4px',
                right: '4px',
                fontSize: '11px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {event.title}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      className="send-request-massage common-modal-sec w-800 pt-4"
    >
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <Button
              className='d-flex bg-transparent text-black border-0'
              size="sm"
              onClick={() => setCurrentMonth(currentMonth.subtract(1, 'month'))}
            >
              ←
            </Button>
            <h5 className="text-purple m-0">
              {currentMonth.format("MMMM YYYY")}
            </h5>
            <Button
              className='d-flex bg-transparent text-black border-0'
              size="sm"
              onClick={() => setCurrentMonth(currentMonth.add(1, 'month'))}
            >
              →
            </Button>
          </div>

          <div className="d-grid" style={{ gridTemplateColumns: 'repeat(7, 1fr)' }}>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => (
              <div key={idx} className="text-heading-calendar">
                {day}
              </div>
            ))}
            {renderCalendar()}
          </div>

          <div className="text-end mt-3">
            <Button variant="btn btn-grey m-0 btn btn-primary" onClick={handleClose}>Close</Button>
          </div>
        </div>

        <style jsx>{`
          .text-purple {
            color: #7d2ba5;
          }
          .bg-purple {
            background-color: #7d2ba5 !important;
          }
        `}</style>
      </Modal.Body>
    </Modal>
  );
}
