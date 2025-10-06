import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import FounderMessage from './FounderMessage'
import BackLink from './BackLink'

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
                                    <div className="cardwhite cardshadow pb-0 ">
                                     <FounderMessage/>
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