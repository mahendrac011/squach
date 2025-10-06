'use client';
import React, { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';

const ReminderSentModal= ({ show, onClose }: { show: boolean, onClose: () => void }) => {
    useEffect(() => {
        if (show) {
            const timer = setTimeout(onClose, 2500); 
            return () => clearTimeout(timer);
        }
    }, [show, onClose]);

    return (
        <Modal show={show} onHide={onClose} centered className="host-profile-modal w-500 common-modal-sec modal-small-box">
            <Modal.Body className="common-modal-body text-center add-modal-padding-box p-5">
                <div className='modal-box-from p-55'>
                    <div className='text-success mb-3'>
                        <svg width="108" height="92" viewBox="0 0 108 92" fill="none" xmlns="http://www.w3.org/2000/svg"><g opacity="0.9"><circle cx="43.0165" cy="4.05164" r="3.66102" fill="#D2FFEB"/><circle cx="104.341" cy="41.577" r="3.66102" fill="#D2FFEB"/><circle cx="46.5709" cy="87.1239" r="3.66102" transform="rotate(105 46.5709 87.1239)" fill="#D2FFEB"/><circle cx="1.83051" cy="27.8461" r="1.83051" fill="#23B674"/><circle cx="80.5415" cy="88.2543" r="1.83051" fill="#23B674"/><circle cx="89.9989" cy="35.2656" r="1.83051" transform="rotate(-45 89.9989 35.2656)" fill="#23B674"/><circle cx="7.64481" cy="52.0561" r="1.83051" transform="rotate(105 7.64481 52.0561)" fill="#D2FFEB"/><circle cx="16.4762" cy="14.1188" r="2.74576" fill="url(#paint0_linear_17030_55157)"/><circle cx="100.679" cy="71.7809" r="2.74576" fill="url(#paint1_linear_17030_55157)"/><circle cx="92.5901" cy="9.37695" r="2.74576" transform="rotate(-45 92.5901 9.37695)" fill="url(#paint2_linear_17030_55157)"/><circle cx="18.3442" cy="75.7716" r="2.74576" transform="rotate(105 18.3442 75.7716)" fill="url(#paint3_linear_17030_55157)"/><g filter="url(#filter0_d_17030_55157)"><rect x="31.1172" y="16.8652" width="51.2543" height="51.2543" rx="25.6271" fill="#23B674" shape-rendering="crispEdges"/><path d="M64.9818 37.9155L53.9987 48.8986L48.9648 43.8647L50.2554 42.5742L53.9987 46.3084L63.6913 36.625L64.9818 37.9155Z" fill="white"/></g></g><defs><filter id="filter0_d_17030_55157" x="16.4731" y="9.5432" width="80.5421" height="80.5421" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dy="7.32204"/><feGaussianBlur stdDeviation="7.32204"/><feComposite in2="hardAlpha" operator="out"/><feColorMatrix type="matrix" values="0 0 0 0 0.12375 0 0 0 0 0.9 0 0 0 0 0.55148 0 0 0 0.16 0"/><feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_17030_55157"/><feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_17030_55157" result="shape"/></filter><linearGradient id="paint0_linear_17030_55157" x1="16.4762" y1="11.373" x2="16.4762" y2="16.8646" gradientUnits="userSpaceOnUse"><stop stop-color="#23B674"/><stop offset="1" stop-color="#7DE9B9"/></linearGradient><linearGradient id="paint1_linear_17030_55157" x1="100.679" y1="69.0352" x2="100.679" y2="74.5267" gradientUnits="userSpaceOnUse"><stop stop-color="#23B674"/><stop offset="1" stop-color="#7DE9B9"/></linearGradient><linearGradient id="paint2_linear_17030_55157" x1="92.5901" y1="6.63119" x2="92.5901" y2="12.1227" gradientUnits="userSpaceOnUse"><stop stop-color="#23B674"/><stop offset="1" stop-color="#7DE9B9"/></linearGradient><linearGradient id="paint3_linear_17030_55157" x1="18.3442" y1="73.0259" x2="18.3442" y2="78.5174" gradientUnits="userSpaceOnUse"><stop stop-color="#23B674"/><stop offset="1" stop-color="#7DE9B9"/></linearGradient></defs></svg>
                    </div>
                    <h5 className="font-text mb-2">Reminder Sent</h5>
                    <p className='m-0 p-0'>Your rent reminder has been successfully sent.</p>
                </div>
            </Modal.Body>
        </Modal>
  )
}

export default ReminderSentModal