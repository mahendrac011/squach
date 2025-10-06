"use client";
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/crossGreen.png";
import PaymentGreen from "../../../../public/images/arrow-check.gif";
import ConfirmationAuthor from '../../../../public/images/confirmation-author.png';
import Intersect from '../../../../public/images/Intersect.png';
import Amico from '../../../../public/images/amico.png';

const VoiceModals = ({ show, handleClose }: any) => {
    const [showFirstModal, setShowFirstModal] = useState(false);
    const [showSecondModal, setShowSecondModal] = useState(false);
    const [showThirdModal, setShowThirdModal] = useState(false);

    useEffect(() => {
        let firstTimer: NodeJS.Timeout;
        let secondTimer: NodeJS.Timeout;

        if (show) {
            setShowFirstModal(true);
            setShowSecondModal(false);
            setShowThirdModal(false);

            // Show second modal after 3 seconds
            firstTimer = setTimeout(() => {
                setShowFirstModal(false);
                setShowSecondModal(true);

                // Show third modal after another 3 seconds
                secondTimer = setTimeout(() => {
                    setShowSecondModal(false);
                    setShowThirdModal(true);
                }, 3000);
            }, 3000);
        }

        return () => {
            clearTimeout(firstTimer);
            clearTimeout(secondTimer);
        };
    }, [show]);

    const closeAll = () => {
        setShowFirstModal(false);
        setShowSecondModal(false);
        setShowThirdModal(false);
        handleClose(); // callback to parent
    };

    return (
        <>
            {/* First Modal */}
            <Modal show={showFirstModal} onHide={closeAll} centered className="Voice-Modal-Popup">
                <Modal.Body className="text-center">
                    <div className='voice-modal-inr'>
                        <p className='m-0'>Hi, I am listening. Please go ahead</p>
                        <p className='m-0 mt-1'>Listing</p>
                        <div className='icon mt-3'>
                            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="56" height="56" rx="28" fill="#FFE5E1"/>
                                <circle cx="28" cy="28" r="24" fill="#F35940"/>
                                <path d="M28 19C28.2449 19 28.4813 19.09 28.6644 19.2527C28.8474 19.4155 28.9643 19.6397 28.993 19.883L29 20V36C28.9997 36.2549 28.9021 36.5 28.7272 36.6854C28.5522 36.8707 28.313 36.9822 28.0586 36.9972C27.8042 37.0121 27.5536 36.9293 27.3582 36.7657C27.1627 36.6021 27.0371 36.3701 27.007 36.117L27 36V20C27 19.7348 27.1054 19.4804 27.2929 19.2929C27.4804 19.1054 27.7348 19 28 19ZM24 22C24.2652 22 24.5196 22.1054 24.7071 22.2929C24.8946 22.4804 25 22.7348 25 23V33C25 33.2652 24.8946 33.5196 24.7071 33.7071C24.5196 33.8946 24.2652 34 24 34C23.7348 34 23.4804 33.8946 23.2929 33.7071C23.1054 33.5196 23 33.2652 23 33V23C23 22.7348 23.1054 22.4804 23.2929 22.2929C23.4804 22.1054 23.7348 22 24 22ZM32 22C32.2652 22 32.5196 22.1054 32.7071 22.2929C32.8946 22.4804 33 22.7348 33 23V33C33 33.2652 32.8946 33.5196 32.7071 33.7071C32.5196 33.8946 32.2652 34 32 34C31.7348 34 31.4804 33.8946 31.2929 33.7071C31.1054 33.5196 31 33.2652 31 33V23C31 22.7348 31.1054 22.4804 31.2929 22.2929C31.4804 22.1054 31.7348 22 32 22ZM20 25C20.2652 25 20.5196 25.1054 20.7071 25.2929C20.8946 25.4804 21 25.7348 21 26V30C21 30.2652 20.8946 30.5196 20.7071 30.7071C20.5196 30.8946 20.2652 31 20 31C19.7348 31 19.4804 30.8946 19.2929 30.7071C19.1054 30.5196 19 30.2652 19 30V26C19 25.7348 19.1054 25.4804 19.2929 25.2929C19.4804 25.1054 19.7348 25 20 25ZM36 25C36.2449 25 36.4813 25.09 36.6644 25.2527C36.8474 25.4155 36.9643 25.6397 36.993 25.883L37 26V30C36.9997 30.2549 36.9021 30.5 36.7272 30.6854C36.5522 30.8707 36.313 30.9822 36.0586 30.9972C35.8042 31.0121 35.5536 30.9293 35.3582 30.7657C35.1627 30.6021 35.0371 30.3701 35.007 30.117L35 30V26C35 25.7348 35.1054 25.4804 35.2929 25.2929C35.4804 25.1054 35.7348 25 36 25Z" fill="white"/>
                            </svg>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>

            {/* Second Modal */}
            <Modal show={showSecondModal} onHide={closeAll} centered className="Voice-Modal-Popup">
                <Modal.Body className="text-center">
                    <div className='voice-modal-inr'>
                        <p className='m-0'>Sorry i didn’t get that. Try saying</p>
                        <div className='icon mt-2 mb-2'>
                            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="56" height="56" rx="28" fill="#FFE5E1"/>
                                <circle cx="28" cy="28" r="24" fill="#F35940"/>
                                <path d="M28 19C28.2449 19 28.4813 19.09 28.6644 19.2527C28.8474 19.4155 28.9643 19.6397 28.993 19.883L29 20V36C28.9997 36.2549 28.9021 36.5 28.7272 36.6854C28.5522 36.8707 28.313 36.9822 28.0586 36.9972C27.8042 37.0121 27.5536 36.9293 27.3582 36.7657C27.1627 36.6021 27.0371 36.3701 27.007 36.117L27 36V20C27 19.7348 27.1054 19.4804 27.2929 19.2929C27.4804 19.1054 27.7348 19 28 19ZM24 22C24.2652 22 24.5196 22.1054 24.7071 22.2929C24.8946 22.4804 25 22.7348 25 23V33C25 33.2652 24.8946 33.5196 24.7071 33.7071C24.5196 33.8946 24.2652 34 24 34C23.7348 34 23.4804 33.8946 23.2929 33.7071C23.1054 33.5196 23 33.2652 23 33V23C23 22.7348 23.1054 22.4804 23.2929 22.2929C23.4804 22.1054 23.7348 22 24 22ZM32 22C32.2652 22 32.5196 22.1054 32.7071 22.2929C32.8946 22.4804 33 22.7348 33 23V33C33 33.2652 32.8946 33.5196 32.7071 33.7071C32.5196 33.8946 32.2652 34 32 34C31.7348 34 31.4804 33.8946 31.2929 33.7071C31.1054 33.5196 31 33.2652 31 33V23C31 22.7348 31.1054 22.4804 31.2929 22.2929C31.4804 22.1054 31.7348 22 32 22ZM20 25C20.2652 25 20.5196 25.1054 20.7071 25.2929C20.8946 25.4804 21 25.7348 21 26V30C21 30.2652 20.8946 30.5196 20.7071 30.7071C20.5196 30.8946 20.2652 31 20 31C19.7348 31 19.4804 30.8946 19.2929 30.7071C19.1054 30.5196 19 30.2652 19 30V26C19 25.7348 19.1054 25.4804 19.2929 25.2929C19.4804 25.1054 19.7348 25 20 25ZM36 25C36.2449 25 36.4813 25.09 36.6644 25.2527C36.8474 25.4155 36.9643 25.6397 36.993 25.883L37 26V30C36.9997 30.2549 36.9021 30.5 36.7272 30.6854C36.5522 30.8707 36.313 30.9822 36.0586 30.9972C35.8042 31.0121 35.5536 30.9293 35.3582 30.7657C35.1627 30.6021 35.0371 30.3701 35.007 30.117L35 30V26C35 25.7348 35.1054 25.4804 35.2929 25.2929C35.4804 25.1054 35.7348 25 36 25Z" fill="white"/>
                            </svg>
                        </div>
                        <p className='m-0 text-red'>Tap microphone to try again</p>
                        
                    </div>
                </Modal.Body>
            </Modal>

            {/* Third Modal */}
            <Modal show={showThirdModal} onHide={closeAll} centered className="Voice-Modal-Popup">
                <Modal.Body className="text-center">
                    <div className='voice-modal-inr'>
                        <p className='m-0'>Go it. Showing result for</p>
                        <p className='m-0 text-red mt-2 mb-2'>Pizza</p>
                        <div className='icon'>
                            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="56" height="56" rx="28" fill="#E9F8F1"/>
                            <circle cx="28" cy="28" r="24" fill="#20A66A"/>
                            <rect x="16.7769" y="16.2769" width="23.4462" height="23.4462" rx="11.7231" stroke="white" stroke-width="0.553846"/>
                            <path d="M22.5 29.6302L25.769 33L34.5 24" stroke="white" stroke-width="0.593407" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>

                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
};

export default VoiceModals;