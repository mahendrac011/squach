import React from 'react'
import SpecialOffers from './SpecialOffers'
import { Container } from 'react-bootstrap'
import GetAppsDownload from './GetAppsDownload'
import Cuisines from './Cuisines'
import PopularHotels from './PopularHotels'
import UserAuth from './UserAuth'
import SearchBar from './SearchBar'
import FilterDesign from './FilterDesign'
import TopExplore from './TopExplore'

const Home = () => {
  return (
    <div className='main-wrapper'>
      <div className='container px-0 bg-dark-gray'>
        <GetAppsDownload />
        <div className='wrapper-box'>
            <div className='gradient-1 px-40'>
              <UserAuth />
              <SearchBar />
              <SpecialOffers />
            </div>
            <Cuisines />
            <PopularHotels />
        </div>
        <FilterDesign />
        <TopExplore />
      </div>
    </div>
  )
}

export default Home
