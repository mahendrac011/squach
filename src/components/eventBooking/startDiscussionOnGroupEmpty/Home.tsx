import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Link from 'next/link'
import { Button, Dropdown } from 'react-bootstrap'
import MenuTabs from './MenuTabs'
import RightTabsDetails from './RightTabsDetails'
// import SavedEventList from './SavedEventList'


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container bg-gray px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40 pt-4'>
                        <div className='position-relative'>
                            <div className='top-back-box d-flex flex-md-nowrap flex-wrap align-items-center justify-content-between mb-4 gap-2'>
                                <div className='left-btn'>
                                    <Link href="" className='btn btn-back-btn p-0 m-0 d-flex align-items-center gap-2'>
                                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white"/><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M28.5019 20H11.6719" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                        <span>Create a discussion thread</span>
                                    </Link>
                                </div>
                                <div className='right-chat-drop-box'>
                                    <ul className='d-flex align-items-center gap-2 list-unstyled m-0 p-0'>
                                        <li>
                                            <Link href="" className='btn btn-primary'>
                                                Publish Thread
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className='row'>
                                <div className='col-md-4 mb-4'>
                                    <MenuTabs />
                                </div>
                                <div className='col-md-8 mb-4'>
                                    <RightTabsDetails />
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
