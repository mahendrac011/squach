import React from 'react'
import GroceryAndKitchen from './GroceryAndKitchen'
import SnacksAndDrinks from './SnacksAndDrinks'
import BeautyAndPersonalCare from './BeautyAndPersonalCare'
import HouseholdEssentials from './HouseholdEssentials'
import Mostlovedbrands from './Mostlovedbrands'
import CartSummary from './CartSummary'
import NavigationBottom from './NavigationBottom'
import CategoryMenu from './CategoryMenu'
import BannerCoupan from './BannerCoupan'
import BigOffer from './BigOffer'
import TopRatedYou from './TopRatedYou'
import MartSell from './MartSell'
import MartOffer from './MartOffer'
import GetAppsDownload from './GetAppsDownload'
import UserAuth from './UserAuth'
import SearchBar from './SearchBar'

const Home = () => {
  return (
    <div className='wrapper-main sec-mart-main mark-page'>
      <div className='loader d-none'>
        <div className="progress"></div>
      </div>
      <GetAppsDownload />
      <UserAuth />
      <SearchBar />
      <CategoryMenu />
      <BannerCoupan />
      <BigOffer />
      <TopRatedYou />
      <GroceryAndKitchen />
      <SnacksAndDrinks />
      <BeautyAndPersonalCare />
      <HouseholdEssentials />
      <Mostlovedbrands />
      <MartSell />
      <MartOffer />
      <CartSummary />
      <NavigationBottom />
    </div>
  )
}

export default Home