import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'

export default function RootLayout() {
  return (
    <div className="container">
        <Header/>
        <div style = {{minHeight:640}}>
            <Outlet/>
        </div>
        <Footer/>
    </div>
  )
}
