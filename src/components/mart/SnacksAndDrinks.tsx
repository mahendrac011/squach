"use client";
import Image from "next/image";
import Link from "next/link";
import React from 'react'

import ImageSnacks1 from "../../../public/images/snacks-img-1.png"
import ImageSnacks2 from "../../../public/images/snacks-img-2.png"
import ImageSnacks3 from "../../../public/images/snacks-img-3.png"
import ImageSnacks4 from "../../../public/images/snacks-img-4.png"
import ImageSnacks5 from "../../../public/images/snacks-img-5.png"
import ImageSnacks6 from "../../../public/images/snacks-img-6.png"


const SnacksAndDrinks = () => {
    return (
        <div className="sec-mart-product">
            <div className="container">
                <div className="px-40">
                    <div className="section-heading">
                        <h2 className="heading-title m-0">Snacks & Drinks</h2>
                    </div>
                    <div className="row gx-2 gx-md-3">
                        <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                            <Link href="" className="card-white">
                                <div className="prod-thumb">
                                    <Image src={ImageSnacks1}  alt="" />
                                </div>
                                <p>Chips and Namkeen's</p>
                            </Link>
                        </div>
                        <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                            <Link href="" className="card-white">
                                <div className="prod-thumb">
                                    <Image src={ImageSnacks2}  alt="" />
                                </div>
                                <p>Ice Cream and Frozen</p>
                            </Link>
                        </div>
                        <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                            <Link href="" className="card-white">
                                <div className="prod-thumb">
                                    <Image src={ImageSnacks3}  alt="" />
                                </div>
                                <p>Chocolates and Sweets</p>
                            </Link>
                        </div>
                        <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                            <Link href="" className="card-white">
                                <div className="prod-thumb">
                                    <Image src={ImageSnacks4}  alt="" />
                                </div>
                                <p>Cold Drinks and Juices</p>
                            </Link>
                        </div>
                        <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                            <Link href="" className="card-white">
                                <div className="prod-thumb">
                                    <Image src={ImageSnacks5}  alt="" />
                                </div>
                                <p>Noodles, Pasta, Vermi</p>
                            </Link>
                        </div>
                        <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                            <Link href="" className="card-white">
                                <div className="prod-thumb">
                                    <Image src={ImageSnacks6}  alt="" />
                                </div>
                                <p>Frozen Food</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SnacksAndDrinks
