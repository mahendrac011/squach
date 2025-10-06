"use client";
import { useState } from 'react';
import { Tabs, Tab, Button } from 'react-bootstrap';
import BasicInfo from './BasicInfo';
import BrandingInfo from './BrandingInfo';
import GroupSetting from './GroupSetting';


const CreateBasicInfoTabs = () => {
  
    const [key, setKey] = useState('DatePlace');
    const [visitedTabs, setVisitedTabs] = useState(['DatePlace']);
  
    const tabOrder = ['DatePlace', 'GuestDetails', 'Enhancements'];
  
    const updateVisitedTabs = (selectedKey) => {
      const selectedIndex = tabOrder.indexOf(selectedKey);
      const newVisited = tabOrder.slice(0, selectedIndex + 1);
      setVisitedTabs(newVisited);
    };
  
    const handleNext = () => {
      const currentIndex = tabOrder.indexOf(key);
      if (currentIndex < tabOrder.length - 1) {
        const nextKey = tabOrder[currentIndex + 1];
        setKey(nextKey);
        updateVisitedTabs(nextKey);
      }
    };
  
    const handleTabSelect = (selectedKey) => {
      setKey(selectedKey);
      updateVisitedTabs(selectedKey);
    };
  
    const renderTitle = (eventKey, label) => {
      const isVisited = visitedTabs.includes(eventKey);
      return (
        <span className={`tab-title d-flex align-items-center justify-content-center gap-lg-2 gap-1 flex-row-reverse ${isVisited ? 'selected' : ''}`}>
          {label}
          {isVisited && (
            <span className="check-icon d-block">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="8" cy="8" r="8" fill="#20A66A" />
                <path d="M5.5 8L7.5 10L11 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )}
        </span>
      );
    };
  
    const renderFooterButtons = (isLastTab = false) => {
      return (
        <div className="footer-step-form d-flex justify-content-end gap-3 mt-4">
          <Button variant="outline-secondary btn-skip-btn btn btn-primary btn btn-primary position-static" onClick={handleNext}>
            {isLastTab ? 'Save for Later' : 'Skip for Now'}
          </Button>
          <Button className="btn btn-secondary" onClick={handleNext}>
            {isLastTab ? 'Save & Next' : 'Save & Next'}
          </Button>
        </div>
      );
    };


  return (
    <div className='tabs-com-sec position-relative'>
      <Tabs activeKey={key} onSelect={handleTabSelect} className="tabs-nav-box align-items-center text-center flex-nowrap overflow-auto d-flex gap-0 mb-0">
        <Tab eventKey="DatePlace" title={renderTitle('DatePlace', 'Basic Info')}>
          <div className="tabs-inner px-40 bg-gray">
            <div className="inner-tabs-box pt-4">
                <BasicInfo />
                <hr className='mt-5' />
                {renderFooterButtons()}
            </div>
          </div>
        </Tab>
        <Tab eventKey="GuestDetails" title={renderTitle('GuestDetails', 'Branding Info')}>
          <div className="tabs-inner px-40 bg-gray">
            <div className="inner-tabs-box">
                <div className='col-md-12 mb-5'>
                  <BrandingInfo />
                  <hr className='mt-5' />
                  {renderFooterButtons()}
                </div>
            </div>
          </div>
        </Tab>
        <Tab eventKey="Enhancements" title={renderTitle('Enhancements', 'Group Setting')}>
          <div className="tabs-inner px-40 bg-gray">
            <div className="inner-tabs-box">
                <div className='col-md-12 mb-5'>
                  <GroupSetting />
                  <hr className='mt-5' />
                  {renderFooterButtons(true)}
                </div>
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  )
}

export default CreateBasicInfoTabs