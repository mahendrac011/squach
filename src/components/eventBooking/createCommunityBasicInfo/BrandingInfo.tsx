'use client';

import '../../../app/flags.css';
import React, { useRef, useState } from 'react';
import { Form } from 'react-bootstrap';

const BrandingInfo = () => {
  const inputRef1 = useRef<HTMLInputElement>(null);
  const inputRef2 = useRef<HTMLInputElement>(null);
  const [uploadedFiles1, setUploadedFiles1] = useState<File[]>([]);
  const [uploadedFiles2, setUploadedFiles2] = useState<File[]>([]);

  const handleDrop = (e: React.DragEvent, field: number) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    if (field === 1) {
      setUploadedFiles1(prev => [...prev, ...files]);
    } else {
      setUploadedFiles2(prev => [...prev, ...files]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, field: number) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    if (field === 1) {
      setUploadedFiles1(prev => [...prev, ...files]);
    } else {
      setUploadedFiles2(prev => [...prev, ...files]);
    }
  };

  const triggerUpload = (field: number) => {
    if (field === 1) {
      inputRef1.current?.click();
    } else {
      inputRef2.current?.click();
    }
  };

  const renderFileNames = (files: File[]) => (
    <>
      {files.length > 0 && (
        <>
          {files[0] && <div>{files[0].name}</div>}
          {files[1] && <div>{files[1].name}</div>}
          {files[2] && <div>{files[2].name}</div>}
        </>
      )}
    </>
  );

  return (
    <div className='branding-info-sec pt-4'>
      <div className='row'>

        {/* Upload Field 1 */}
        <div className='col-md-4'>
          <div className="form-group mb-24 h-100">
            <Form.Label>Group Icon</Form.Label>
            <div
              onClick={() => triggerUpload(1)}
              onDrop={(e) => handleDrop(e, 1)}
              onDragOver={(e) => e.preventDefault()}
              className="border-upload text-center d-flex align-items-center justify-content-center flex-column"
              style={{
                height: '218px',
                width: '100%',
                aspectRatio: '3 / 1',
                cursor: 'pointer',
              }}
            >
              {uploadedFiles1.length === 0 && (
                <>
                  <div className="fs-4 mb-2">
                    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.5005 0.349609C9.28191 0.349609 7.11317 1.00749 5.2685 2.24006C3.42383 3.47263 1.98608 5.22453 1.13707 7.27422C0.288063 9.3239 0.065924 11.5793 0.498745 13.7553C0.931566 15.9312 1.99991 17.9299 3.56867 19.4987C5.13743 21.0674 7.13616 22.1358 9.3121 22.5686C11.488 23.0014 13.7435 22.7793 15.7931 21.9303C17.8428 21.0813 19.5947 19.6435 20.8273 17.7989C22.0599 15.9542 22.7177 13.7854 22.7177 11.5669C22.7144 8.59289 21.5316 5.74165 19.4286 3.63872C17.3257 1.53578 14.4745 0.352908 11.5005 0.349609ZM11.5005 20.2914C9.77493 20.2914 8.08812 19.7797 6.65338 18.8211C5.21864 17.8624 4.10039 16.4998 3.44005 14.9056C2.77971 13.3114 2.60694 11.5572 2.94357 9.8648C3.28021 8.17241 4.11114 6.61784 5.33129 5.3977C6.55144 4.17755 8.10601 3.34661 9.7984 3.00998C11.4908 2.67334 13.245 2.84611 14.8392 3.50645C16.4334 4.16679 17.796 5.28504 18.7547 6.71978C19.7133 8.15453 20.225 9.84133 20.225 11.5669C20.2225 13.88 19.3026 16.0977 17.6669 17.7333C16.0313 19.369 13.8136 20.2889 11.5005 20.2914ZM16.9014 11.5669C16.9014 11.8974 16.7701 12.2145 16.5363 12.4482C16.3026 12.6819 15.9856 12.8132 15.655 12.8132H12.7468V15.7214C12.7468 16.052 12.6155 16.369 12.3818 16.6027C12.1481 16.8365 11.831 16.9678 11.5005 16.9678C11.1699 16.9678 10.8529 16.8365 10.6192 16.6027C10.3854 16.369 10.2541 16.052 10.2541 15.7214V12.8132H7.34593C7.01538 12.8132 6.69836 12.6819 6.46462 12.4482C6.23088 12.2145 6.09957 11.8974 6.09957 11.5669C6.09957 11.2363 6.23088 10.9193 6.46462 10.6856C6.69836 10.4518 7.01538 10.3205 7.34593 10.3205H10.2541V7.41233C10.2541 7.08178 10.3854 6.76476 10.6192 6.53102C10.8529 6.29728 11.1699 6.16597 11.5005 6.16597C11.831 6.16597 12.1481 6.29728 12.3818 6.53102C12.6155 6.76476 12.7468 7.08178 12.7468 7.41233V10.3205H15.655C15.9856 10.3205 16.3026 10.4518 16.5363 10.6856C16.7701 10.9193 16.9014 11.2363 16.9014 11.5669Z" fill="#838383"/></svg>
                  </div>
                  <div className="text-muted small">Upload image</div>
                </>
              )}
              {renderFileNames(uploadedFiles1)}
              <Form.Control
                type="file"
                multiple
                onChange={(e) => handleChange(e, 1)}
                ref={inputRef1}
                className="d-none"
              />
            </div>
          </div>
        </div>

        {/* Upload Field 2 */}
        <div className='col-md-8'>
          <div className="form-group mb-24 h-100">
            <Form.Label>Banner Image</Form.Label>
            <div
              onClick={() => triggerUpload(2)}
              onDrop={(e) => handleDrop(e, 2)}
              onDragOver={(e) => e.preventDefault()}
              className="border-upload text-center d-flex align-items-center justify-content-center flex-column"
              style={{
                height: '218px',
                width: '100%',
                aspectRatio: '3 / 1',
                cursor: 'pointer',
              }}
            >
              {uploadedFiles2.length === 0 && (
                <>
                  <div className="fs-4 mb-2">
                    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.5005 0.349609C9.28191 0.349609 7.11317 1.00749 5.2685 2.24006C3.42383 3.47263 1.98608 5.22453 1.13707 7.27422C0.288063 9.3239 0.065924 11.5793 0.498745 13.7553C0.931566 15.9312 1.99991 17.9299 3.56867 19.4987C5.13743 21.0674 7.13616 22.1358 9.3121 22.5686C11.488 23.0014 13.7435 22.7793 15.7931 21.9303C17.8428 21.0813 19.5947 19.6435 20.8273 17.7989C22.0599 15.9542 22.7177 13.7854 22.7177 11.5669C22.7144 8.59289 21.5316 5.74165 19.4286 3.63872C17.3257 1.53578 14.4745 0.352908 11.5005 0.349609ZM11.5005 20.2914C9.77493 20.2914 8.08812 19.7797 6.65338 18.8211C5.21864 17.8624 4.10039 16.4998 3.44005 14.9056C2.77971 13.3114 2.60694 11.5572 2.94357 9.8648C3.28021 8.17241 4.11114 6.61784 5.33129 5.3977C6.55144 4.17755 8.10601 3.34661 9.7984 3.00998C11.4908 2.67334 13.245 2.84611 14.8392 3.50645C16.4334 4.16679 17.796 5.28504 18.7547 6.71978C19.7133 8.15453 20.225 9.84133 20.225 11.5669C20.2225 13.88 19.3026 16.0977 17.6669 17.7333C16.0313 19.369 13.8136 20.2889 11.5005 20.2914ZM16.9014 11.5669C16.9014 11.8974 16.7701 12.2145 16.5363 12.4482C16.3026 12.6819 15.9856 12.8132 15.655 12.8132H12.7468V15.7214C12.7468 16.052 12.6155 16.369 12.3818 16.6027C12.1481 16.8365 11.831 16.9678 11.5005 16.9678C11.1699 16.9678 10.8529 16.8365 10.6192 16.6027C10.3854 16.369 10.2541 16.052 10.2541 15.7214V12.8132H7.34593C7.01538 12.8132 6.69836 12.6819 6.46462 12.4482C6.23088 12.2145 6.09957 11.8974 6.09957 11.5669C6.09957 11.2363 6.23088 10.9193 6.46462 10.6856C6.69836 10.4518 7.01538 10.3205 7.34593 10.3205H10.2541V7.41233C10.2541 7.08178 10.3854 6.76476 10.6192 6.53102C10.8529 6.29728 11.1699 6.16597 11.5005 6.16597C11.831 6.16597 12.1481 6.29728 12.3818 6.53102C12.6155 6.76476 12.7468 7.08178 12.7468 7.41233V10.3205H15.655C15.9856 10.3205 16.3026 10.4518 16.5363 10.6856C16.7701 10.9193 16.9014 11.2363 16.9014 11.5669Z" fill="#838383"/></svg>
                  </div>
                  <div className="text-muted small">Upload image</div>
                </>
              )}
              {renderFileNames(uploadedFiles2)}
              <Form.Control
                type="file"
                multiple
                onChange={(e) => handleChange(e, 2)}
                ref={inputRef2}
                className="d-none"
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BrandingInfo;
