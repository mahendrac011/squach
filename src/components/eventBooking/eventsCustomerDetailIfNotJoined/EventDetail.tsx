import React from 'react'
import EventLocation from './EventLocation'
import Community from './Community'
import EventHosts from './EventHosts'
import PrivacyPolicy from './PrivacyPolicy'
import CommunityYetRight from './CommunityYetRight'
import CommunityAdmins from './CommunityAdmins'
import TagsCommunity from './TagsCommunity'
import ExploreNeaighouring from './ExploreNeaighouring'

const EventDetail = () => {
  return (
    <div className='event-detail-not-joined-sec'>
        <div className='row rvc-box-main'>
            <div className='col-lg-5 col-md-6 mb-4'>
                <div className='right-network-box'>
                    <EventLocation />
                    <Community />
                    <EventHosts />
                    <PrivacyPolicy />
                </div>
            </div>
            <div className='col-lg-7 col-md-6 mb-4'>
                <div className='lrft-network-box'>
                    <CommunityYetRight />
                    <CommunityAdmins />
                    <TagsCommunity />
                    <ExploreNeaighouring />
                </div>
            </div>
        </div>
    </div>
  )
}

export default EventDetail