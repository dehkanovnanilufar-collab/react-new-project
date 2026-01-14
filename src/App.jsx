import React from 'react'
import Header from './components/header/Header'
import Banner from './components/banner/Banner'
import Companies from './components/companies/Companies'
import Product from './components/product/Product'
import Degrees from './components/degrees/Degrees'
import Beauty from './components/beauty/Beauty'

const App = () => {
  return (
    <div>
      <Header/>
      <Banner/>
      <Companies/>
      <Product/>
      <Degrees/>
      <Beauty/>
    </div>
  )
}

export default App
