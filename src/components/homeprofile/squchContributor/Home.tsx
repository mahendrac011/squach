import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BackLink from './BackLink';
import BecomeContributor from './BecomeContributor';

const Home = () => {
  return (
    <div>
          <div className='wrapper-main profile-main'>
            <div className='container px-0 bg-dark-gray'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 '>
                        <div className="px-40">
                            <BackLink/>
                           <section className='pb-5'>
                                <div className="container">
                                    <div className="cardwhite cardshadow  ">
                                        <BecomeContributor/>
                                    </div>
                                </div>
                            </section>                        
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Home