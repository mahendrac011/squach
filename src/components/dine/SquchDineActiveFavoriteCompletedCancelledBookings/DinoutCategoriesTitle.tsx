"use client";
import React from 'react'
import Image from "next/image";
import ImageBulding from "../../../../public/images/bulding-frame.png";


const DinoutCategoriesTitle = () => {
    return (
        <div className='pageTitleSec'>
            <div className='section-block container mb-0'>
                <div className='lighter-pink-bg position-relative '>
                    <Image src={ImageBulding} alt="Image" />
                    <div className='sectiont-text d-flex justify-content-center text-center px-40 position-absolute'>
                        <h2 className='section-heading m-0'>Reorder</h2>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default DinoutCategoriesTitle
