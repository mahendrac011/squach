"use client";
import { useState } from 'react';
import { Tabs, Tab } from 'react-bootstrap';
import About from './About';
import Discussion from './Discussion';
import Media from './Media';
import Reviews from './Reviews';


const SocialNetworkTabs = () => {
  const [key, setKey] = useState<string>('Reviews');
  const handleTabSelect = (selectedKey: string | null) => {
    if (selectedKey !== null) {
      setKey(selectedKey);
    }
  };

  const renderTitle = (label: string) => (
    <span className="tab-title d-flex align-items-center gap-2 justify-content-center mt-4">
      {label}
    </span>
  );

  return (
    <div className='tabs-com-sec position-relative'>
      <Tabs
        activeKey={key}
        onSelect={handleTabSelect}
        className="tabs-nav-box align-items-center text-center flex-nowrap overflow-auto d-flex gap-0 m-0"
      >

        <Tab eventKey="Reviews" title={renderTitle('Reviews')}>
          <div className="tabs-inner px-40 bg-gray">
            <div className="inner-tabs-box">
              <Reviews />
            </div>
          </div>
        </Tab>
        <Tab eventKey="About" title={renderTitle('About')}>
          <div className="tabs-inner px-40 bg-gray">
            <div className="inner-tabs-box">
                <About />
            </div>
          </div>
        </Tab>

        <Tab eventKey="Discussion" title={renderTitle('Discussion')}>
          <div className="tabs-inner px-40 bg-gray">
            <div className="inner-tabs-box">
                  <Discussion />
            </div>
          </div>
        </Tab>

        <Tab eventKey="Media" title={renderTitle('Media')}>
          <div className="tabs-inner px-40 bg-gray">
            <div className="inner-tabs-box pt-4 pb-4">
              <Media />
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  )
}

export default SocialNetworkTabs