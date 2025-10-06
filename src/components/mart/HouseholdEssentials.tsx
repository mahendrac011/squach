"use client";
import Image from "next/image";
import Link from "next/link";
import React from 'react'

import ImageHouseHold1 from "../../../public/images/household-image-1.png"
import ImageHouseHold2 from "../../../public/images/household-image-2.png"
import ImageHouseHold3 from "../../../public/images/household-image-3.png"
import ImageHouseHold4 from "../../../public/images/household-image-4.png"

const HouseholdEssentials = () => {
  return (
    <div className="sec-mart-product">
    <div className="container">
        <div className="px-40">
        <div className="section-heading">
            <h2 className="heading-title m-0">Household Essentials</h2>
        </div>
        <div className="row gx-2 gx-md-3">
            <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                <Link href="" className="card-white">
                    <div className="prod-thumb">
                        <Image src={ImageHouseHold1}  alt="" />
                    </div>
                    <p>Cleaning Essentials</p>
                </Link>
            </div>
            <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                <Link href="" className="card-white">
                    <div className="prod-thumb">
                        <Image src={ImageHouseHold2}  alt="" />
                    </div>
                    <p>Home and Fashion</p>
                </Link>
            </div>
            <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                <Link href="" className="card-white">
                    <div className="prod-thumb">
                        <Image src={ImageHouseHold3}  alt="" />
                    </div>
                    <p>Electrical and Electronics</p>
                </Link>
            </div>
            <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                <Link href="" className="card-white">
                    <div className="prod-thumb">
                        <Image src={ImageHouseHold4}  alt="" />
                    </div>
                    <p>Toys and Stationery</p>
                </Link>
            </div>

        </div>
        </div>
    </div>
</div>
  )
}

export default HouseholdEssentials
