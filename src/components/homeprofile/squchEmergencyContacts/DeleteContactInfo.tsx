import React from 'react';
import Image from 'next/image';
import DeleteIcon from "../../../../public/images/delete-icon-contact.svg";


const DeleteContactInfo = () => {
  return (
    <div>
        <div className="sec-deletecontact">
            <div className="card-block d-flex align-items-center justify-content-between">
                <h6 className='head-06'>Robert Ale <span>(Father)</span></h6>
<Image src={DeleteIcon} alt=""/>
            </div>
            <p className='mb-0 text-muted fw-medium mt-3'>If you remove this contact you have to add it again to send sos alerts in future.</p>
        </div>
    </div>
  )
}

export default DeleteContactInfo