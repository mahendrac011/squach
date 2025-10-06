import Link from 'next/link'
import React from 'react'

const NavigationBottom = () => {
    return (
        <nav className='sec-navigation-bottom'>
            <div className='container'>
                <ul className='d-flex align-items-center justify-content-between list-unstyled m-0'>
                    <li>
                        <Link href="" className='nav-item'>
                            <span className='navicon d-block'>
                                <svg width="28" height="29" viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M14.0002 26.5951C20.4435 26.5951 25.6668 21.3717 25.6668 14.9284C25.6668 8.48506 20.4435 3.26172 14.0002 3.26172C7.55684 3.26172 2.3335 8.48506 2.3335 14.9284C2.3335 21.3717 7.55684 26.5951 14.0002 26.5951Z" stroke="#838383" strokeWidth="1.90909" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M18.0835 14.9297H11.0835" stroke="#838383" strokeWidth="1.90909" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M13.4165 11.4297L9.9165 14.9297L13.4165 18.4297" stroke="#838383" strokeWidth="1.90909" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                            <p className='m-0'>Back</p>
                        </Link>
                    </li>
                    <li className='active'>
                        <Link href="" className='nav-item'>
                            <span className='navicon d-block'>
                                <svg width="28" height="29" viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9.33345 10.2604H7.90662C6.38995 10.2604 5.63279 10.2604 5.09495 10.5696C4.62129 10.8414 4.25729 11.2696 4.06712 11.7818C3.85129 12.3639 3.97495 13.1118 4.22462 14.6051V14.6074L5.31312 21.1408C5.49862 22.2491 5.59079 22.8033 5.86729 23.2198C6.11229 23.5861 6.45412 23.8754 6.85545 24.0563C7.31045 24.2604 7.87279 24.2604 8.99629 24.2604H19.004C20.1275 24.2604 20.6886 24.2604 21.1448 24.0563C21.5461 23.8754 21.8891 23.5861 22.133 23.2198C22.4095 22.8033 22.5016 22.2491 22.686 21.1408L23.7756 14.6074V14.6028C24.0253 13.1094 24.149 12.3628 23.9331 11.7818C23.7432 11.2701 23.3799 10.8411 22.9065 10.5696C22.3686 10.2604 21.6103 10.2604 20.0936 10.2604H18.6668M9.33345 10.2604H18.6668M9.33345 10.2604C9.33345 9.02274 9.82512 7.83575 10.7003 6.96058C11.5755 6.08542 12.7624 5.59375 14.0001 5.59375C15.2378 5.59375 16.4248 6.08542 17.3 6.96058C18.1751 7.83575 18.6668 9.02274 18.6668 10.2604" stroke="#838383" strokeWidth="1.90909" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>

                            </span>
                            <p className='m-0'>Squchmart</p>
                        </Link>
                    </li>
                    <li>
                        <Link href="" className='nav-item'>
                            <span className='navicon d-block'>
                                <svg width="28" height="29" viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M19.8333 12.5951H22.1666C24.4999 12.5951 25.6666 11.4284 25.6666 9.09505V6.76172C25.6666 4.42839 24.4999 3.26172 22.1666 3.26172H19.8333C17.4999 3.26172 16.3333 4.42839 16.3333 6.76172V9.09505C16.3333 11.4284 17.4999 12.5951 19.8333 12.5951Z" stroke="#838383" strokeWidth="1.75" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M5.83325 26.5951H8.16659C10.4999 26.5951 11.6666 25.4284 11.6666 23.0951V20.7617C11.6666 18.4284 10.4999 17.2617 8.16659 17.2617H5.83325C3.49992 17.2617 2.33325 18.4284 2.33325 20.7617V23.0951C2.33325 25.4284 3.49992 26.5951 5.83325 26.5951Z" stroke="#838383" strokeWidth="1.75" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M6.99992 12.5951C9.57725 12.5951 11.6666 10.5057 11.6666 7.92839C11.6666 5.35106 9.57725 3.26172 6.99992 3.26172C4.42259 3.26172 2.33325 5.35106 2.33325 7.92839C2.33325 10.5057 4.42259 12.5951 6.99992 12.5951Z" stroke="#838383" strokeWidth="1.75" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M20.9999 26.5951C23.5772 26.5951 25.6666 24.5057 25.6666 21.9284C25.6666 19.3511 23.5772 17.2617 20.9999 17.2617C18.4226 17.2617 16.3333 19.3511 16.3333 21.9284C16.3333 24.5057 18.4226 26.5951 20.9999 26.5951Z" stroke="#838383" strokeWidth="1.75" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>

                            </span>
                            <p className='m-0'>Categories</p>
                        </Link>
                    </li>
                    <li>
                        <Link href="" className='nav-item'>
                            <span className='navicon d-block'>
                                <svg width="28" height="29" viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M4.65371 18.0299L2.88039 16.2566C2.15706 15.5333 2.15706 14.3432 2.88039 13.6199L4.65371 11.8466C4.95704 11.5432 5.20205 10.9482 5.20205 10.5282V8.01986C5.20205 6.99319 6.04205 6.15322 7.06872 6.15322H9.57705C9.99705 6.15322 10.5921 5.90825 10.8954 5.60492L12.6687 3.83156C13.392 3.10823 14.5821 3.10823 15.3054 3.83156L17.0787 5.60492C17.3821 5.90825 17.977 6.15322 18.397 6.15322H20.9054C21.9321 6.15322 22.772 6.99319 22.772 8.01986V10.5282C22.772 10.9482 23.017 11.5432 23.3204 11.8466L25.0937 13.6199C25.8171 14.3432 25.8171 15.5333 25.0937 16.2566L23.3204 18.0299C23.017 18.3333 22.772 18.9283 22.772 19.3483V21.8565C22.772 22.8832 21.9321 23.7233 20.9054 23.7233H18.397C17.977 23.7233 17.3821 23.9683 17.0787 24.2716L15.3054 26.0449C14.5821 26.7683 13.392 26.7683 12.6687 26.0449L10.8954 24.2716C10.5921 23.9683 9.99705 23.7233 9.57705 23.7233H7.06872C6.04205 23.7233 5.20205 22.8832 5.20205 21.8565V19.3483C5.20205 18.9166 4.95704 18.3216 4.65371 18.0299Z" stroke="#838383" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M10.5 18.4297L17.5 11.4297" stroke="#838383" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M16.9102 17.8451H16.9207" stroke="#838383" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M11.0769 12.013H11.0874" stroke="#838383" strokeWidth="2.33333" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>

                            </span>
                            <p className='m-0'>Offers</p>
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default NavigationBottom
