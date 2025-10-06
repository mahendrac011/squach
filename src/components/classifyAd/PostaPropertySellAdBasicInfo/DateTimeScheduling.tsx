"use client";

import React, { useRef, useState } from "react";
import { Form, Button } from "react-bootstrap";
import Image from "next/image";

const DateTimeScheduling = () => {
  const photoInputRef = useRef<HTMLInputElement>(null);
  const licenseInputRef = useRef<HTMLInputElement>(null);

  const [photoImages, setPhotoImages] = useState<File[]>([]);
  const [licenseImages, setLicenseImages] = useState<File[]>([]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setPhotoImages([...photoImages, ...Array.from(files)]);
    }
  };

  const handleLicenseUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setLicenseImages([...licenseImages, ...Array.from(files)]);
    }
  };

  const removePhotoImage = (index: number) => {
    setPhotoImages(photoImages.filter((_, i) => i !== index));
  };

  const removeLicenseImage = (index: number) => {
    setLicenseImages(licenseImages.filter((_, i) => i !== index));
  };

  const renderImageBox = (
    file: File,
    index: number,
    onRemove: (index: number) => void
  ) => (
    <div key={index} className="upload-box position-relative col-lg-3 col-6 mb-4">
      <Image src={URL.createObjectURL(file)} alt={`Uploaded ${index}`} width={150} height={100} />
      <Button
        variant="link"
        className="position-absolute bg-transparent p-0"
        style={{ width: 40, height: 40, lineHeight: 1 }}
        onClick={() => onRemove(index)}
      >
        {/* Close SVG */}
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <rect width="40" height="40" rx="20" fill="black" fillOpacity="0.2" />
          <path
            d="M27.5449 25.954C27.7563 26.1653 27.875 26.452 27.875 26.7509C27.875 27.0497 27.7563 27.3364 27.5449 27.5477..."
            fill="white"
          />
        </svg>
      </Button>
    </div>
  );

  return (
    <div className="date-time-scheduling-sec pt-4 basic-info-sec form-box-sec">
      <div className="inner-info-sec">
        <Form className="position-relative">
          <div className="row">
            {/* Upload Photos */}
            <div className="modal-content-inner">
              <Form.Label>Upload Photos</Form.Label>
              <div className="upload-gallery-box mt-0 mb-0">
                <div className="upload-main-box row">
                  {photoImages.map((file, index) =>
                    renderImageBox(file, index, removePhotoImage)
                  )}
                  <div className="col-lg-3 col-6 mb-4" onClick={() => photoInputRef.current?.click()}>
                    <div className="upload-box upload-img-box d-flex align-items-center justify-content-center border flex-column rounded text-center px-md-4 p-2">
                      {/* Upload SVG */}
                      <svg width="27" height="28" viewBox="0 0 27 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.4985 2.85156C11.28 2.85156 9.11121 3.50944 7.26654 4.74201C5.42187 5.97458 3.98413 7.72648 3.13512 9.77617C2.28611 11.8259 2.06397 14.0813 2.49679 16.2572C2.92961 18.4331 3.99795 20.4319 5.56672 22.0006C7.13548 23.5694 9.13421 24.6377 11.3101 25.0706C13.4861 25.5034 15.7415 25.2812 17.7912 24.4322C19.8409 23.5832 21.5928 22.1455 22.8253 20.3008C24.0579 18.4561 24.7158 16.2874 24.7158 14.0688C24.7125 11.0948 23.5296 8.2436 21.4267 6.14067C19.3238 4.03774 16.4725 2.85486 13.4985 2.85156ZM13.4985 22.7934C11.773 22.7934 10.0862 22.2817 8.65143 21.323C7.21668 20.3644 6.09844 19.0018 5.4381 17.4076C4.77776 15.8134 4.60498 14.0592 4.94162 12.3668C5.27826 10.6744 6.10919 9.1198 7.32934 7.89965C8.54949 6.6795 10.1041 5.84857 11.7964 5.51193C13.4888 5.17529 15.2431 5.34807 16.8373 6.00841C18.4315 6.66875 19.7941 7.78699 20.7527 9.22174C21.7114 10.6565 22.2231 12.3433 22.2231 14.0688C22.2206 16.382 21.3006 18.5996 19.665 20.2353C18.0293 21.8709 15.8117 22.7909 13.4985 22.7934ZM18.8994 14.0688C18.8994 14.3994 18.7681 14.7164 18.5344 14.9501C18.3006 15.1839 17.9836 15.3152 17.6531 15.3152H14.7449V18.2234C14.7449 18.5539 14.6136 18.8709 14.3798 19.1047C14.1461 19.3384 13.8291 19.4697 13.4985 19.4697C13.168 19.4697 12.851 19.3384 12.6172 19.1047C12.3835 18.8709 12.2522 18.5539 12.2522 18.2234V15.3152H9.34398C9.01342 15.3152 8.69641 15.1839 8.46267 14.9501C8.22893 14.7164 8.09762 14.3994 8.09762 14.0688C8.09762 13.7383 8.22893 13.4213 8.46267 13.1875C8.69641 12.9538 9.01342 12.8225 9.34398 12.8225H12.2522V9.91429C12.2522 9.58373 12.3835 9.26671 12.6172 9.03298C12.851 8.79924 13.168 8.66792 13.4985 8.66792C13.8291 8.66792 14.1461 8.79924 14.3798 9.03298C14.6136 9.26671 14.7449 9.58373 14.7449 9.91429V12.8225H17.6531C17.9836 12.8225 18.3006 12.9538 18.5344 13.1875C18.7681 13.4213 18.8994 13.7383 18.8994 14.0688Z" fill="#838383"/></svg>
                      <div className="small mt-1">Add More</div>
                    </div>
                    <input
                      type="file"
                      ref={photoInputRef}
                      className="d-none"
                      multiple
                      accept="image/*"
                      onChange={handlePhotoUpload}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* License / Certification */}
            <div className="modal-content-inner">
              <Form.Label>License / Certification</Form.Label>
              <div className="upload-gallery-box mt-0 mb-0">
                <div className="upload-main-box row">
                  {licenseImages.map((file, index) =>
                    renderImageBox(file, index, removeLicenseImage)
                  )}
                  <div className="col-lg-3 col-6 mb-4" onClick={() => licenseInputRef.current?.click()}>
                    <div className="upload-box upload-img-box d-flex align-items-center justify-content-center border flex-column rounded text-center px-md-4 p-2">
                      {/* Upload SVG */}
                      <svg width="27" height="28" viewBox="0 0 27 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.4985 2.85156C11.28 2.85156 9.11121 3.50944 7.26654 4.74201C5.42187 5.97458 3.98413 7.72648 3.13512 9.77617C2.28611 11.8259 2.06397 14.0813 2.49679 16.2572C2.92961 18.4331 3.99795 20.4319 5.56672 22.0006C7.13548 23.5694 9.13421 24.6377 11.3101 25.0706C13.4861 25.5034 15.7415 25.2812 17.7912 24.4322C19.8409 23.5832 21.5928 22.1455 22.8253 20.3008C24.0579 18.4561 24.7158 16.2874 24.7158 14.0688C24.7125 11.0948 23.5296 8.2436 21.4267 6.14067C19.3238 4.03774 16.4725 2.85486 13.4985 2.85156ZM13.4985 22.7934C11.773 22.7934 10.0862 22.2817 8.65143 21.323C7.21668 20.3644 6.09844 19.0018 5.4381 17.4076C4.77776 15.8134 4.60498 14.0592 4.94162 12.3668C5.27826 10.6744 6.10919 9.1198 7.32934 7.89965C8.54949 6.6795 10.1041 5.84857 11.7964 5.51193C13.4888 5.17529 15.2431 5.34807 16.8373 6.00841C18.4315 6.66875 19.7941 7.78699 20.7527 9.22174C21.7114 10.6565 22.2231 12.3433 22.2231 14.0688C22.2206 16.382 21.3006 18.5996 19.665 20.2353C18.0293 21.8709 15.8117 22.7909 13.4985 22.7934ZM18.8994 14.0688C18.8994 14.3994 18.7681 14.7164 18.5344 14.9501C18.3006 15.1839 17.9836 15.3152 17.6531 15.3152H14.7449V18.2234C14.7449 18.5539 14.6136 18.8709 14.3798 19.1047C14.1461 19.3384 13.8291 19.4697 13.4985 19.4697C13.168 19.4697 12.851 19.3384 12.6172 19.1047C12.3835 18.8709 12.2522 18.5539 12.2522 18.2234V15.3152H9.34398C9.01342 15.3152 8.69641 15.1839 8.46267 14.9501C8.22893 14.7164 8.09762 14.3994 8.09762 14.0688C8.09762 13.7383 8.22893 13.4213 8.46267 13.1875C8.69641 12.9538 9.01342 12.8225 9.34398 12.8225H12.2522V9.91429C12.2522 9.58373 12.3835 9.26671 12.6172 9.03298C12.851 8.79924 13.168 8.66792 13.4985 8.66792C13.8291 8.66792 14.1461 8.79924 14.3798 9.03298C14.6136 9.26671 14.7449 9.58373 14.7449 9.91429V12.8225H17.6531C17.9836 12.8225 18.3006 12.9538 18.5344 13.1875C18.7681 13.4213 18.8994 13.7383 18.8994 14.0688Z" fill="#838383"/></svg>
                      <div className="small mt-1">Add License / Certification</div>
                    </div>
                    <input
                      type="file"
                      ref={licenseInputRef}
                      className="d-none"
                      multiple
                      accept="image/*"
                      onChange={handleLicenseUpload}
                    />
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
