import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import TermsConditions from './TermsConditions'

const Home = () => {
    return (
        <div>
            <div className='wrapper-main profile-main'>
                <div className='container px-0 bg-dark-gray'>
                    <GetAppsDownload />
                    <div className='wrapper-box'>
                        <div className='gradient-1 '>
                            <div className="px-40">
                                <div className="back-toolbar">
                                    <div className="d-flex align-items-center mb-2">
                                        <a className="btn btn-back" href="">
                                            <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.57 5.97461L3.5 12.0446L9.57 18.1146" stroke="#652669" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20.4999 12.0449H3.66992" stroke="#652669" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>
                                        <div className="toolbar-title d-none d-md-block">
                                            <h2 className="heading02 m-0">Terms & Conditions</h2>
                                        </div>
                                    </div>
                                </div>

                                <section className='about-squch-section pb-5'>
                                    <div className="container">
                                        <div className="cardwhite cardshadow">
                                           <TermsConditions/>
                                        </div>
                                    </div>
                                </section>


                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home