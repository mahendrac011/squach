"use client";
import React, { useRef, useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Image from "next/image";
import CloseModal from "../../../../public/images/close-modal.png";
import { Form } from "react-bootstrap";

const TenantsMaintenanceRequestModal = ({ show, onClose }: any) => {
    
      const photoInputRef = useRef<HTMLInputElement>(null);
    
      const [photoImages, setPhotoImages] = useState<File[]>([]);
      const [licenseImages, setLicenseImages] = useState<File[]>([]);
    
      const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
          setPhotoImages([...photoImages, ...Array.from(files)]);
        }
      };
    
    
      const removePhotoImage = (index: number) => {
        setPhotoImages(photoImages.filter((_, i) => i !== index));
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
            style={{ width: 18, height: 18, lineHeight: 1 }}
            onClick={() => onRemove(index)}
          >
            {/* Close SVG */}

            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><foreignObject x="-3.97656" y="-3.47656" width="24" height="24"><div xmlns="http://www.w3.org/1999/xhtml"></div></foreignObject><g data-figma-bg-blur-radius="4">
<rect x="0.0234375" y="0.523438" width="16" height="16" rx="8" fill="black" fill-opacity="0.2"/>
<path d="M11.0406 10.9042C11.1252 10.9888 11.1727 11.1034 11.1727 11.223C11.1727 11.3426 11.1252 11.4572 11.0406 11.5417C10.9561 11.6263 10.8414 11.6738 10.7219 11.6738C10.6023 11.6738 10.4877 11.6263 10.4031 11.5417L8.02225 9.16012L5.64062 11.541C5.55609 11.6255 5.44143 11.673 5.32187 11.673C5.20232 11.673 5.08766 11.6255 5.00312 11.541C4.91859 11.4565 4.87109 11.3418 4.87109 11.2222C4.87109 11.1027 4.91859 10.988 5.00312 10.9035L7.38475 8.52262L5.00387 6.141C4.91934 6.05646 4.87184 5.9418 4.87184 5.82225C4.87184 5.70269 4.91934 5.58804 5.00387 5.5035C5.08841 5.41896 5.20307 5.37147 5.32262 5.37147C5.44218 5.37147 5.55684 5.41896 5.64137 5.5035L8.02225 7.88512L10.4039 5.50312C10.4884 5.41859 10.6031 5.37109 10.7226 5.37109C10.8422 5.37109 10.9568 5.41859 11.0414 5.50312C11.1259 5.58766 11.1734 5.70232 11.1734 5.82187C11.1734 5.94143 11.1259 6.05609 11.0414 6.14062L8.65975 8.52262L11.0406 10.9042Z" fill="white"/>
</g>
<defs>
<clipPath id="bgblur_0_16891_72518_clip_path" transform="translate(3.97656 3.47656)"><rect x="0.0234375" y="0.523438" width="16" height="16" rx="8"/>
</clipPath></defs>
</svg>

          </Button>
        </div>
      );

  return (
    <Modal
      show={show}
      onHide={onClose}
      centered
      keyboard={true}
      className="host-profile-modal w-500 common-modal-sec modal-small-box pt-4"
    >
      <Modal.Header className="border-0">
        <Button variant="close-btn" className=" border-0" onClick={onClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>
      <Modal.Body className="common-modal-body p-0 text-left">
        <div className="modal-box-from">
          <div className="modal-block-header mb-0 pb-2 border-bottom p-4">
            <h2 className="modal-title text-start text-capitalize">
              Maintenance Request
            </h2>
          </div>
          <div className="form-box-modal p-4">
            <p>Please confirm a suitable time for the property visit.</p>
            <div className="modal-content-inner upload-photo-modal-box">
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
            
            <div className='w-100'>
                <div className="form-group mb-24">
                    <Form.Label >Category</Form.Label>
                    <Form.Select aria-label="Default select example">
                        <option>Enter Title</option>
                        <option value="1">Title</option>
                    </Form.Select>
                </div>
            </div>   
            <div className='w-100'>
                <div className="form-group mb-24">
                    <Form.Label>Sub Category</Form.Label>
                    <Form.Select aria-label="Default select example">
                        <option>Enter Title</option>
                        <option value="1">Title</option>
                    </Form.Select>
                </div>
            </div> 
            
            <div className='w-100'>
                <div className="form-group mb-24">
                    <Form.Label className='d-flex gap-1'>Title <span><svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.4" d="M6.50065 12.4173C9.49219 12.4173 11.9173 9.99219 11.9173 7.00065C11.9173 4.00911 9.49219 1.58398 6.50065 1.58398C3.50911 1.58398 1.08398 4.00911 1.08398 7.00065C1.08398 9.99219 3.50911 12.4173 6.50065 12.4173Z" fill="#B0B0B0"/><path d="M6.5 7.94857C6.72208 7.94857 6.90625 7.7644 6.90625 7.54232V4.83398C6.90625 4.6119 6.72208 4.42773 6.5 4.42773C6.27792 4.42773 6.09375 4.6119 6.09375 4.83398V7.54232C6.09375 7.7644 6.27792 7.94857 6.5 7.94857Z" fill="#B0B0B0"/><path d="M6.99898 8.96008C6.9719 8.89508 6.93398 8.83549 6.88523 8.78133C6.83107 8.73258 6.77148 8.69466 6.70648 8.66758C6.57648 8.61341 6.42482 8.61341 6.29482 8.66758C6.22982 8.69466 6.17023 8.73258 6.11607 8.78133C6.06732 8.83549 6.0294 8.89508 6.00232 8.96008C5.97523 9.02508 5.95898 9.09549 5.95898 9.16591C5.95898 9.23633 5.97523 9.30674 6.00232 9.37174C6.0294 9.44216 6.06732 9.49633 6.11607 9.55049C6.17023 9.59924 6.22982 9.63716 6.29482 9.66424C6.35982 9.69133 6.43023 9.70758 6.50065 9.70758C6.57107 9.70758 6.64148 9.69133 6.70648 9.66424C6.77148 9.63716 6.83107 9.59924 6.88523 9.55049C6.93398 9.49633 6.9719 9.44216 6.99898 9.37174C7.02607 9.30674 7.04232 9.23633 7.04232 9.16591C7.04232 9.09549 7.02607 9.02508 6.99898 8.96008Z" fill="#B0B0B0"/></svg></span></Form.Label>
                    <Form.Control type="text" placeholder="Enter Title"  aria-label="Enter Group name here" />
                </div>
            </div> 
            
            <div className='w-100'>
                <div className="form-group mb-1 h-100">
                    <Form.Label className='d-flex gap-1'>Description </Form.Label>
                    <Form.Control as="textarea" placeholder="Description" className="" rows={5}/>
                </div>
            </div>

          </div>
        </div>
      </Modal.Body>
      <Modal.Footer className="footer-step-form p-4 pt-0 pb-3 modal-footer-box d-flex align-items-center gap-2 pt-1 justify-content-md-end justify-content-center mt-0">
        <Button variant="light" className="btn btn-grey" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" className="btn btn-primary">
          Submit
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default TenantsMaintenanceRequestModal;
