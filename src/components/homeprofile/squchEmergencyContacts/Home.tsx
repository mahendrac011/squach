import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BackLink from './BackLink'
import SearchBar from './SearchBar'
import ContactsEmergency from './ContactsEmergency';

const Home = () => {
    return (
        <div className="main-wrapper sec-languagechange">
            <div className="container px-0 bg-dark-gray">
                <GetAppsDownload />
                <div className='gradient-1'>
                    <div className='px-40 '>
                        <BackLink />
                    </div>                    
                <div className="px-40 pb-4">
                    <div className="cardwhite cardshadow">
                        <SearchBar/>
                     <ContactsEmergency/>
                    </div>
                </div>
                </div>
            </div>
        </div>
    )
}

export default Home
