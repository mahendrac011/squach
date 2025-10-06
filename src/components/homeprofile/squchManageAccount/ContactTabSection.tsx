import React from 'react';
import { Tab, Tabs } from "react-bootstrap";
import '../../../app/flags.css';
import CommunityTabs from './CommunityTabs';
import DocumentsTab from './DocumentsTab';
import BasicDetails from './BasicDetails';

const ContactTabSection = () => {



  return (
    <div>
      <div className='booking-card-sec'>

        <div className='tabs-mart-sec  contact-form-sec sec-gap pt-0 px-0 '>
          <div className='container'>
            <div className='tabs-inner-booking profile-tabs'>

              <Tabs defaultActiveKey="details-box" id="justify-tab-example" className="mb-3" justify>
                <Tab eventKey="details-box" title="Basic Details">
                <BasicDetails/>
                </Tab>

                <Tab eventKey="document" title="Documents">
               <DocumentsTab/>

                </Tab>

                <Tab eventKey="community" title="Community">
                <CommunityTabs/>
                </Tab>
              </Tabs>

            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default ContactTabSection