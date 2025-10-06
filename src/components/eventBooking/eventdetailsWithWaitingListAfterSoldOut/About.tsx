import React from 'react'
import CommunityYetRight from './CommunityYetRight'
import CommunityAdmins from './CommunityAdmins'
import TagsCommunity from './TagsCommunity'
import ExploreNeaighouring from './ExploreNeaighouring'
import EventLocation from './EventLocation'
import Community from './Community'
import EventHosts from './EventHosts'
import PrivacyPolicy from './PrivacyPolicy'

const About = () => {
  return (
    <div className='about-network-sec pt-4'>
        <div className='row'>
            <div className='col-lg-7 col-md-6 mb-4'>
                <div className='lrft-network-box'>
                    <CommunityYetRight />
                    <CommunityAdmins />
                    <TagsCommunity />
                    <ExploreNeaighouring />
                </div>
            </div>
            <div className='col-lg-5 col-md-6 mb-4'>
                <div className='right-network-box'>
                    <EventLocation />
                    <Community />
                    <EventHosts />
                    <PrivacyPolicy />
                </div>
            </div>

        </div>
    </div>
  )
}

export default About