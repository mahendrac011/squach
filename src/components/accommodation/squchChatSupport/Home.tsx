import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BackLink from './BackLink'
import SupportTickets from './SupportTickets'

const Home = () => {
    return (
        <div className="main-wrapper sec-raisea-ticket accomdation-support">
            <div className="container px-0 bg-dark-gray">
                <GetAppsDownload />
                    <SupportTickets />
            </div>
        </div>
    )
}

export default Home
