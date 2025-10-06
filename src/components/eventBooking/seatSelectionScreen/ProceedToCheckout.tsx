import Link from 'next/link'
import React from 'react'

const ProceedToCheckout = () => {
  return (
    <div className='box-card p-24 proceed-checkout-sec'>
        <div className='inner-proceed-checkout'>
            <ul className='p-0 m-0 list-unstyled gap-2 d-flex flex-column mb-5'>
                <li className='d-flex align-items-center gap-2'>
                    <span className='border-spot'>B2</span>
                    <span className='text-box'>Available (240)</span>
                </li>
                <li className='d-flex align-items-center gap-2'>
                    <span className='border-spot spot-not-avilabel'>
                        <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.7591 9.969C10.9 10.1099 10.9792 10.301 10.9792 10.5002C10.9792 10.6995 10.9 10.8906 10.7591 11.0315C10.6182 11.1724 10.4271 11.2515 10.2279 11.2515C10.0286 11.2515 9.83751 11.1724 9.69661 11.0315L5.72849 7.06212L1.75911 11.0302C1.61822 11.1711 1.42712 11.2503 1.22786 11.2503C1.02861 11.2503 0.83751 11.1711 0.696614 11.0302C0.555717 10.8894 0.476563 10.6983 0.476562 10.499C0.476562 10.2997 0.555717 10.1086 0.696614 9.96775L4.66599 5.99962L0.697863 2.03025C0.556967 1.88935 0.477813 1.69825 0.477813 1.499C0.477813 1.29974 0.556967 1.10864 0.697863 0.967746C0.83876 0.82685 1.02986 0.747695 1.22911 0.747695C1.42837 0.747695 1.61947 0.82685 1.76036 0.967746L5.72849 4.93712L9.69786 0.967121C9.83876 0.826225 10.0299 0.74707 10.2291 0.74707C10.4284 0.74707 10.6195 0.826225 10.7604 0.967121C10.9013 1.10802 10.9804 1.29911 10.9804 1.49837C10.9804 1.69763 10.9013 1.88873 10.7604 2.02962L6.79099 5.99962L10.7591 9.969Z" fill="#B0B0B0"/></svg>
                    </span>
                    <span className='text-box'>booked (27)</span>
                </li>
                <li className='d-flex align-items-center gap-2'>
                    <span className='border-spot active-spot'>C3</span>
                    <span className='text-box'>Selected (5)</span>
                </li>
            </ul>
            <div className='bottom-checkout'>
                <h6 className='mt-3'>Ground Floor</h6>
                <ul className='p-0 m-0 list-unstyled'>
                    <li className='d-flex align-items-center justify-content-between gap-2'>
                        <span>₵100 X 2 (Gold Box)</span>
                        <span>₵200</span>
                    </li>
                    <li className='d-flex align-items-center justify-content-between gap-2'>
                        <span>₵140 X 2 (Silver Box)</span>
                        <span>₵280</span>
                    </li>
                </ul>
                <h6 className='mt-3'>Balcony</h6>
                <ul className='p-0 m-0 list-unstyled'>
                    <li className='d-flex align-items-center justify-content-between gap-2'>
                        <span> --</span>
                        <span> --</span>
                    </li>
                </ul>
            </div>
            <Link href="" className='btn btn-primary w-100 mt-4'>Proceed to Checkout</Link>
        </div>
    </div>
  )
}

export default ProceedToCheckout