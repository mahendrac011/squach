"use client";
import { useState } from 'react';
import { Tabs, Tab, Button } from 'react-bootstrap';
import AllReviews from './AllReviews';
import Transactions from './Transactions';
import Documents from './Documents';


const CommunityDetailsTabs = () => {

  const [key, setKey] = useState<string>('About');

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
    <div className='tabs-com-sec position-relative bg-gray'>
      <Tabs
        activeKey={key}
        onSelect={handleTabSelect}
        className="tabs-nav-box align-items-center text-center flex-nowrap overflow-auto d-flex gap-0"
      >
        <Tab eventKey="About" title={renderTitle('Transactions')}>
          <div className="tabs-inner px-40">
            <div className="inner-tabs-box transaction-history-sec">
                <Transactions />
            </div>
          </div>
        </Tab>

        <Tab eventKey="Discussion" title={renderTitle('Documents')}>
          <div className="tabs-inner px-40">
            <div className="inner-tabs-box">
              <Documents />
            </div>
          </div>
        </Tab>

        <Tab eventKey="Reviews" title={renderTitle('Reviews')}>
          <div className="tabs-inner px-40">
            <div className="inner-tabs-box">
              <div className='row'>
                <div className='col-md-12 mb-4'>
                  <AllReviews />
                </div>
              </div>
            </div>
          </div>
        </Tab>

      </Tabs>
    </div>
  )
}

export default CommunityDetailsTabs