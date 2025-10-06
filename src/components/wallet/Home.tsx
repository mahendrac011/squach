'use client'
import Link from 'next/link'
import GetAppsDownload from './GetAppsDownload';
import WalletleftCard from './walletleftCard';
import WalletrightCard from './walletrightCard';

const Home = () => {
  return (
    <div className="sec-accommodation-main">
      <div className="container px-0 bg-dark-gray min-vh-100">
        <div className="d-md-block d-none">
          <GetAppsDownload />
        </div>
        <div className="gradient-1 ">
          <div className="px-40 pt-4 pb-5">
            <div className='top-back-box d-flex align-items-center justify-content-between mb-4'>
              <div className='left-btn'>
                <Link href="" className='btn btn-back-btn p-0 m-0 d-flex align-items-center gap-3'>
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="white" /><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" /><path d="M28.5019 20H11.6719" stroke="#78297F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <span className="d-block text-purple">My Wallet</span>
                </Link>
              </div>
              <div className='SquchCoin d-flex align-items-center'>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" >
                  <g clipPath="url(#clip0_17287_41449)">
                    <path fillRule="evenodd" clipRule="evenodd" d="M11.993 23.9859C5.38489 23.9859 0 18.6151 0 11.993C0 5.38489 5.38489 0 11.993 0C18.6151 0 23.9859 5.38489 23.9859 11.993C23.9859 18.6151 18.6151 23.9859 11.993 23.9859Z" fill="#FFDE50" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M11.7109 0.0140381H12.2733V2.89629C12.2733 3.26184 11.7109 3.26184 11.7109 2.89629V0.0140381Z" fill="#FAA300" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M20.2734 3.31812C20.414 3.45871 20.5406 3.58525 20.6671 3.72585L18.6284 5.76451C18.3754 6.01759 17.9676 5.63797 18.2348 5.37084L20.2734 3.31812Z" fill="#FAA300" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M23.9853 11.7118V12.2742H21.1031C20.7235 12.2742 20.7235 11.7118 21.1031 11.7118H23.9853Z" fill="#FAA300" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M20.6679 20.2742C20.5414 20.4148 20.4148 20.5413 20.2742 20.6678L18.2356 18.6292C17.9684 18.3761 18.3621 17.9684 18.6292 18.2355L20.6679 20.2742Z" fill="#FAA300" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M11.9921 23.9859C11.9078 23.9859 11.8094 23.9859 11.7109 23.9859V21.1037C11.7109 20.7241 12.2733 20.7241 12.2733 21.1037V23.9859C12.189 23.9859 12.0906 23.9859 11.9921 23.9859Z" fill="#FAA300" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M3.72512 20.6678C3.58452 20.5412 3.45798 20.4147 3.31738 20.2741L5.35605 18.2354C5.62318 17.9683 6.01686 18.362 5.76378 18.6291L3.72512 20.6678Z" fill="#FAA300" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M0.0136719 12.2742V11.7118H2.89592C3.26147 11.7118 3.26147 12.2742 2.89592 12.2742H0.0136719Z" fill="#FAA300" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M3.31738 3.72585L3.72512 3.31812L5.76378 5.37084C6.03092 5.62391 5.62318 6.01759 5.37011 5.76451L3.31738 3.72585Z" fill="#FAA300" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M11.9931 21.3849C6.8191 21.3849 2.61523 17.167 2.61523 11.993C2.61523 6.81898 6.8191 2.61511 11.9931 2.61511C17.1671 2.61511 21.385 6.81898 21.385 11.993C21.385 17.167 17.1671 21.3849 11.9931 21.3849Z" fill="#FFBD00" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M15.5925 17.8278C15.4379 17.8278 12.4009 16.0984 11.9932 15.8735L8.53451 17.7856C8.32362 17.8981 8.07054 17.7153 8.11272 17.4903L8.85789 13.5958L5.97564 10.8963C5.80692 10.7276 5.90534 10.4464 6.13029 10.4042L10.067 9.91214L11.7401 6.34096C11.8526 6.116 12.1479 6.116 12.2603 6.34096L13.9335 9.91214L17.8702 10.4042C18.1092 10.4464 18.1936 10.7276 18.0248 10.8963L15.1285 13.5958L15.8737 17.4903C15.9159 17.6591 15.7753 17.8278 15.5925 17.8278Z" fill="#FFEA94" />
                  </g>
                  <defs>
                    <clipPath id="clip0_17287_41449">
                      <rect width="24" height="24" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
                <h5 className='mb-0 ps-2'> 230 </h5>
              </div>
            </div>
            <div className="WalletBottomSec">
              <div className='row'>
                <div className='col-lg-5'>
                  <div className='box-card p-3 mb-3 borderBox'>
                    <WalletleftCard />
                  </div>
                </div>
                <div className='col-lg-7'>
                  <div className='box-card p-3'>
                    <h5 className='mb-0'> Transaction History </h5>
                    <div className='mt-2'>
                      <WalletrightCard />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
