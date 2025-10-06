import React from 'react'
import CommunityYetRight from './CommunityYetRight'
import CommunityAdmins from './CommunityAdmins'
import ExploreNeaighouring from './ExploreNeaighouring'
import EventLocation from './EventLocation'
import EventHosts from './EventHosts'
import TagsCommunity from './TagsCommunity'
import Community from './Community'
import Vendors from './Vendors'
import Gateman from './Gateman'
import Enhancements from './Enhancements'
import SetPriceVariation from './SetPriceVariation'
import FloorPlan from './FloorPlan'
import Link from 'next/link'

const EventPreview = () => {
  return (
    <div className='about-network-sec pt-4'>
        <div className='row'>
            <div className='col-lg-5 col-md-6 mb-4'>
                <div className='right-network-box'>
                    <EventLocation />
                    <EventHosts />
                    <TagsCommunity />
                    <Community />
                    <Vendors />
                    <Gateman />
                </div>
            </div>
            <div className='col-lg-7 col-md-6 mb-4'>
                <div className='lrft-network-box'>
                    <CommunityYetRight />
                    <CommunityAdmins />
                    <FloorPlan />
                    <ExploreNeaighouring />
                    <SetPriceVariation />
                    <Enhancements />
                </div>
            </div>
            
            <div className='col-md-12 mb-5'>
                <hr className='light-grey-border'/>
                <ul className='d-flex align-items-center justify-content-end list-unstyled p-0 m-0 gap-2 pt-3'>
                    <li>
                        <Link href="" className='btn btn btn-primary btn-light bg-white btn-text-dark'>Save as Draft</Link>
                    </li>
                    <li>
                        <Link href="" className='btn btn-primary'>Publish Event</Link>
                    </li>
                </ul>
            </div>

        </div>
    </div>
  )
}

export default EventPreview