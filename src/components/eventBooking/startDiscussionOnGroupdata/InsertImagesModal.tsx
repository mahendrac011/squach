"use client";

import React, { useRef, useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import UploadIcon from "../../../../public/images/upload-img-box.png";

const InsertImagesModal = ({ show, handleClose }: any) => {
      const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setUploadedImages([...uploadedImages, ...Array.from(files)]);
    }
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setUploadedImages(uploadedImages.filter((_, index) => index !== indexToRemove));
  };

  return (
     <>
    <Modal show={show} onHide={handleClose} centered className="send-request-massage common-modal-sec w-800 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner">
          <h2>Upload an image</h2>
          <p>Upload images that best represents your mood.</p>

          <div className='upload-gallery-box mt-4 mb-0'>
             <div className="upload-main-box row">
            {uploadedImages.map((file, index) => (
              <div key={index} className="upload-box position-relative col-lg-4 col-6 mb-4">
                <Image src={URL.createObjectURL(file)} alt={`Uploaded ${index}`} width={150} height={100} />
                <Button variant="link" className="position-absolute bg-transparent p-0" style={{ width: 40, height: 40, lineHeight: 1 }} onClick={() => handleRemoveImage(index)}>
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="black" fill-opacity="0.2"/><path d="M27.5449 25.954C27.7563 26.1653 27.875 26.452 27.875 26.7509C27.875 27.0497 27.7563 27.3364 27.5449 27.5477C27.3336 27.7591 27.0469 27.8778 26.748 27.8778C26.4492 27.8778 26.1625 27.7591 25.9512 27.5477L19.999 21.5937L14.0449 27.5459C13.8336 27.7572 13.5469 27.8759 13.248 27.8759C12.9492 27.8759 12.6625 27.7572 12.4512 27.5459C12.2398 27.3345 12.1211 27.0479 12.1211 26.749C12.1211 26.4501 12.2398 26.1635 12.4512 25.9521L18.4052 19.9999L12.453 14.0459C12.2417 13.8345 12.123 13.5479 12.123 13.249C12.123 12.9501 12.2417 12.6635 12.453 12.4521C12.6644 12.2408 12.951 12.122 13.2499 12.122C13.5488 12.122 13.8355 12.2408 14.0468 12.4521L19.999 18.4062L25.953 12.4512C26.1644 12.2398 26.451 12.1211 26.7499 12.1211C27.0488 12.1211 27.3354 12.2398 27.5468 12.4512C27.7581 12.6625 27.8769 12.9492 27.8769 13.248C27.8769 13.5469 27.7581 13.8336 27.5468 14.0449L21.5927 19.9999L27.5449 25.954Z" fill="white"/></svg>
                </Button>
              </div>
            ))}

            {/* Upload Trigger */}

            <div className="col-lg-4 col-6 mb-4" onClick={() => fileInputRef.current?.click()}>
              <div className='upload-box upload-img-box d-flex align-items-center justify-content-center border flex-column rounded text-center px-md-4 p-2'>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 15.9998C1.45 15.9998 0.979333 15.8042 0.588 15.4128C0.196666 15.0215 0.000666667 14.5505 0 13.9998V11.9998C0 11.7165 0.0960001 11.4792 0.288 11.2878C0.48 11.0965 0.717333 11.0005 1 10.9998C1.28267 10.9992 1.52033 11.0952 1.713 11.2878C1.90567 11.4805 2.00133 11.7178 2 11.9998V13.9998H14V11.9998C14 11.7165 14.096 11.4792 14.288 11.2878C14.48 11.0965 14.7173 11.0005 15 10.9998C15.2827 10.9992 15.5203 11.0952 15.713 11.2878C15.9057 11.4805 16.0013 11.7178 16 11.9998V13.9998C16 14.5498 15.8043 15.0208 15.413 15.4128C15.0217 15.8048 14.5507 16.0005 14 15.9998H2ZM7 3.84982L5.125 5.72482C4.925 5.92482 4.68767 6.02082 4.413 6.01282C4.13833 6.00482 3.90067 5.90049 3.7 5.69982C3.51667 5.49982 3.42067 5.26649 3.412 4.99982C3.40333 4.73315 3.49933 4.49982 3.7 4.29982L7.3 0.69982C7.4 0.59982 7.50833 0.529153 7.625 0.48782C7.74167 0.446486 7.86667 0.425487 8 0.42482C8.13333 0.424153 8.25833 0.445153 8.375 0.48782C8.49167 0.530486 8.6 0.601153 8.7 0.69982L12.3 4.29982C12.5 4.49982 12.596 4.73315 12.588 4.99982C12.58 5.26649 12.484 5.49982 12.3 5.69982C12.1 5.89982 11.8627 6.00415 11.588 6.01282C11.3133 6.02149 11.0757 5.92549 10.875 5.72482L9 3.84982V10.9998C9 11.2832 8.904 11.5208 8.712 11.7128C8.52 11.9048 8.28267 12.0005 8 11.9998C7.71733 11.9992 7.48 11.9032 7.288 11.7118C7.096 11.5205 7 11.2832 7 10.9998V3.84982Z" fill="#838383"/></svg>
                <div className="small mt-1">Click to upload media file or drag and drop your file here...</div>
              </div>
              <input type="file" ref={fileInputRef} className="d-none" multiple accept="image/*" onChange={handleFileUpload}/>
            </div>

          </div>
          </div>
        </div>
      </Modal.Body>
        <hr className='light-grey-border'/>
      <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0">
        <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel </Button>
        <Button type='button' className='btn btn-primary'> Upload Images </Button>
      </Modal.Footer>
    </Modal>
    </>
  )
}

export default InsertImagesModal