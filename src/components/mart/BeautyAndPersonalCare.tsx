"use client";
import Image from "next/image";
import Link from "next/link";
import React from 'react'

import ImageSnack1 from "../../../public/images/beauty-care-img-1.png"
import ImageSnack2 from "../../../public/images/beauty-care-img-2.png"
import ImageSnack3 from "../../../public/images/beauty-care-img-3.png"
import ImageSnack4 from "../../../public/images/beauty-care-img-4.png"
import ImageSnack5 from "../../../public/images/beauty-care-img-5.png"
import ImageSnack6 from "../../../public/images/beauty-care-img-6.png"


const BeautyAndPersonalCare = () => {
    return (
        <div className="sec-mart-product sec-gap">
            <div className="container">
                <div className="px-40">
                <div className="section-heading">
                    <h2 className="heading-title m-0">Beauty & Personal Care</h2>
                </div>
                <div className="row gx-2 gx-md-3">
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageSnack1}  alt="" />
                            </div>
                            <p>Bath and Body</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageSnack2}  alt="" />
                            </div>
                            <p>Hair Care</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageSnack3}  alt="" />
                            </div>
                            <p>Skincare and Beauty</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageSnack4}  alt="" />
                            </div>
                            <p>Oral Care</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageSnack5}  alt="" />
                            </div>
                            <p>Feminine Hygiene</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageSnack6}  alt="" />
                            </div>
                            <p>Baby Care</p>
                        </Link>
                    </div>
                </div>
                </div>
            </div>
        </div>
    )
}

export default BeautyAndPersonalCare
