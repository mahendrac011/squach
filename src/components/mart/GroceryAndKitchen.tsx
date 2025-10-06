"use client";
import Image from "next/image";
import Link from "next/link";
import React from 'react'

import ImageGrocery1 from "../../../public/images/grocery-img-1.png"
import ImageGrocery2 from "../../../public/images/grocery-img-2.png"
import ImageGrocery3 from "../../../public/images/grocery-img-3.png"
import ImageGrocery4 from "../../../public/images/grocery-img-4.png"
import ImageGrocery5 from "../../../public/images/grocery-img-5.png"
import ImageGrocery6 from "../../../public/images/grocery-img-6.png"
import ImageGrocery7 from "../../../public/images/grocery-img-7.png"
import ImageGrocery8 from "../../../public/images/grocery-img-8.png"
import ImageGrocery9 from "../../../public/images/grocery-img-9.png"
import ImageGrocery10 from "../../../public/images/grocery-img-10.png"
import ImageGrocery11 from "../../../public/images/grocery-img-11.png"
import ImageGrocery12 from "../../../public/images/grocery-img-12.png"

const GroceryAndKitchen = () => {
    return (
        <div className="sec-mart-product sec-gap">
            <div className="container">
                <div className="px-40">
                <div className="section-heading">
                    <h2 className="heading-title m-0">Grocery & Kitchen</h2>
                </div>
                <div className="row gx-2 gx-md-3">
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageGrocery1}  alt="" />
                            </div>
                            <p>Dairy, Bread & Eggs</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageGrocery2}  alt="" />
                            </div>
                            <p>Fresh Fruits</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageGrocery3}  alt="" />
                            </div>
                            <p>Cereals and Breakfast</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageGrocery4}  alt="" />
                            </div>
                            <p>Atta Rice & Dals</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageGrocery5}  alt="" />
                            </div>
                            <p>Oils and Ghee</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageGrocery6}  alt="" />
                            </div>
                            <p>Masala and Dry Fruits</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageGrocery7}  alt="" />
                            </div>
                            <p>Bakery</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageGrocery8}  alt="" />
                            </div>
                            <p>Biscuits and Cakes</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageGrocery9}  alt="" />
                            </div>
                            <p>Tea, Coffee and More</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageGrocery10}  alt="" />
                            </div>
                            <p>Kitchen and Dining</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageGrocery11}  alt="" />
                            </div>
                            <p>Meat and Seafood</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImageGrocery12}  alt="" />
                            </div>
                            <p>Fresh Vegetables</p>
                        </Link>
                    </div>
                </div>
                </div>
            </div>
        </div>
    )
}

export default GroceryAndKitchen
