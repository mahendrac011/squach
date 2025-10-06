import React from 'react'
import SquchmartCategories from './SquchmartCategories'
import PageTitle from './PageTitle'
import UserAuth from './UserAuth'
import GetAppsDownload from './GetAppsDownload'
import SearchBar from './SearchBar'
import GroceryAndKitchen from './GroceryAndKitchen'
import SnacksDrinks from './SnacksDrinks'
import BeautyAndPersonalCare from './BeautyAndPersonalCare'
import HouseholdEssentials from './HouseholdEssentials'
import SearchBarList from './SearchBarList'
import BackLink from '../FoodDeliveryRestaurentShopMenu/BackLink'
import BackLinkSearch from './BackLinkSearch'

const Home = () => {
  return (
    <div className='main-wrapper'>
      <div className='container px-0 bg-dark-gray'>
        <GetAppsDownload />
        <div className='wrapper-box smsrp-w-b'>
          <div className='gradient-1'>
            {/* <div className='px-40'>
              <UserAuth />
            </div> */}
            {/* <PageTitle /> */}
            <div className='px-40 pt-4'>
              {/* <SearchBar /> */}
              <BackLinkSearch /> 
              <SearchBarList />
              <GroceryAndKitchen />
              {/* <SnacksDrinks />
              <BeautyAndPersonalCare />
              <HouseholdEssentials /> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
