"use client";
import { useState } from 'react';
import { Tabs, Tab } from 'react-bootstrap';
import LiveEvent from './LiveEvent';
import UpcomingEvents from './UpcomingEvents';
import EventsHistory from './EventsHistory';

const BookingsLiveEventListTab = () => {
  const [key, setKey] = useState<string>('Groups');

  const handleTabSelect = (selectedKey: string | null) => {
    if (selectedKey !== null) {
      setKey(selectedKey);
    }
  };

  const renderTitle = (label: string) => (
    <span className="tab-title d-flex align-items-center gap-2 justify-content-center">
      {label}
    </span>
  );

  return (
    <div className='tabs-com-sec position-relative'>
      <Tabs
        activeKey={key}
        onSelect={handleTabSelect}
        className="tabs-nav-box align-items-center text-center flex-nowrap overflow-auto d-flex gap-0"
      >
        <Tab eventKey="Groups" title={renderTitle('Live Event')}>
          <div className="tabs-inner px-40">
            <div className="inner-tabs-box">
                <LiveEvent />
            </div>
          </div>
        </Tab>

        <Tab eventKey="Events" title={renderTitle('Upcoming Events')}>
          <div className="tabs-inner px-40 pe-0">
            <div className="inner-tabs-box">
              <div className='row'>
                <div className='col-md-12 mb-5'>
                  <UpcomingEvents /> 
                </div>
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="People" title={renderTitle('Completed')}>
          <div className="tabs-inner px-40">
            <div className="inner-tabs-box">
              <div className='row'>
                <div className='col-md-12 mb-5'>
                   <EventsHistory />
                </div>
              </div>
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  )
}

export default BookingsLiveEventListTab