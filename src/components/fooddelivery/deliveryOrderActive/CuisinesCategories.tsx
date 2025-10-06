"use client";
import React from 'react'
import Image from "next/image";
import ImageDinoutCategories1 from "../../../../public/images/dinout-categories-img-1.jpg";
import Link from 'next/link';


const CuisinesCategories = () => {
    return (
        <div className='sec-dinoutcategories sec-gap pt-0'>
            <div className='px-40'>
                <div className='mb-4'>
                </div>
                <div className='row gx-3 row-dinoutcategories'>
                    <div className='col-3 col-lg-6 col-xl-3'>
                        <div className='card-dinout-categories text-center'>
                            <Link href="">
                                <div className='categoriesImg'>
                                    <Image src={ImageDinoutCategories1} alt="Image"  className='' />
                                </div>
                                <p>Italian</p>
                            </Link>
                        </div>
                    </div>
                    <div className='col-3 col-lg-6 col-xl-3'>
                        <div className='card-dinout-categories text-center'>
                            <Link href="">
                                <div className='categoriesImg'>
                                    <Image src={ImageDinoutCategories1} alt="Image"  className='' />
                                </div>
                                <p>Mexican</p>
                            </Link>
                        </div>
                    </div>
                    <div className='col-3 col-lg-6 col-xl-3'>
                        <div className='card-dinout-categories text-center'>
                            <Link href="">
                                <div className='categoriesImg'>
                                    <Image src={ImageDinoutCategories1} alt="Image"  className='' />
                                </div>
                                <p>Chinese</p>
                            </Link>
                        </div>
                    </div>
                    <div className='col-3 col-lg-6 col-xl-3'>
                        <div className='card-dinout-categories text-center'>
                            <Link href="">
                                <div className='categoriesImg'>
                                    <Image src={ImageDinoutCategories1} alt="Image"  className='' />
                                </div>
                                <p>indian</p>
                            </Link>
                        </div>
                    </div>
                    <div className='col-3 col-lg-6 col-xl-3'>
                        <div className='card-dinout-categories text-center'>
                            <Link href="">
                                <div className='categoriesImg'>
                                    <Image src={ImageDinoutCategories1} alt="Image"  className='' />
                                </div>
                                <p>Thai</p>
                            </Link>
                        </div>
                    </div>
                    <div className='col-3 col-lg-6 col-xl-3'>
                        <div className='card-dinout-categories text-center'>
                            <Link href="">
                                <div className='categoriesImg'>
                                    <Image src={ImageDinoutCategories1} alt="Image"  className='' />
                                </div>
                                <p>American</p>
                            </Link>
                        </div>
                    </div>
                    <div className='col-3 col-lg-6 col-xl-3'>
                        <div className='card-dinout-categories text-center'>
                            <Link href="">
                                <div className='categoriesImg'>
                                    <Image src={ImageDinoutCategories1} alt="Image"  className='' />
                                </div>
                                <p>Japanese</p>
                            </Link>
                        </div>
                    </div>
                    <div className='col-3 col-lg-6 col-xl-3'>
                        <div className='card-dinout-categories text-center'>
                            <Link href="">
                                <div className='categoriesImg'>
                                    <Image src={ImageDinoutCategories1} alt="Image"  className='' />
                                </div>
                                <p>French</p>
                            </Link>
                        </div>
                    </div>
                    <div className='col-3 col-lg-6 col-xl-3'>
                        <div className='card-dinout-categories text-center'>
                            <Link href="">
                                <div className='categoriesImg'>
                                    <Image src={ImageDinoutCategories1} alt="Image"  className='' />
                                </div>
                                <p>European</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CuisinesCategories
