'use client';
import Link from 'next/link';
import React, { useRef, useState } from 'react';
import { Form } from 'react-bootstrap';

const PropertyMoveOutChecklist = () => {
  return (
    <div>
         <div className="modal-box-from">
          <div className="modal-block-header mb-3 pb-2 p-0">
            <h2 className="modal-title text-start text-capitalize">
              Property Move Out Checklist
            </h2>
          </div>
          <div className="form-box-modal p-0">
            <ul className='p-0  m-0 '>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>Property cleaned thoroughly</span>
                  <span><Form.Check aria-label="option 1" checked/> </span>
                </li>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>All personal items removed</span>
                  <span><Form.Check aria-label="option 1" /> </span>
                </li>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>Minor repairs completed (if needed)</span>
                  <span><Form.Check aria-label="option 1" /> </span>
                </li>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>Final meter readings recorded</span>
                  <span><Form.Check aria-label="option 1" /> </span>
                </li>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>All keys and remotes returned</span>
                  <span><Form.Check aria-label="option 1" /> </span>
                </li>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>Final inspection completed with tenant</span>
                  <span><Form.Check aria-label="option 1" /> </span>
                </li>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>Settle final dues before releasing deposit</span>
                  <span><Form.Check aria-label="option 1" /> </span>
                </li>
            </ul>
            <div className='d-flex align-items-center justify-content-end mt-4'>
                <Link href="" className='btn btn-primary'>Confirm Checklist</Link>
            </div>
          </div>
        </div>
    </div>
  )
}

export default PropertyMoveOutChecklist