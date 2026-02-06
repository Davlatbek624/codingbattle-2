import React, { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from './components/navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Footer from './components/footer/Footer'
import PageTitle from './components/pagetitle/PageTitle'

const HomePage = lazy(() => import('./pages/HomePage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const EntoirenmentPage = lazy(() => import('./pages/EntoirentmentPage'))
const GeneralPage = lazy(() => import('./pages/GeneralPage'))
const HealthPage = lazy(() => import('./pages/HealthPage'))
const BusinessPage = lazy(() => import('./pages/BusinessPage'))

export default function App() {

  return (
    <>
      <Navbar />
      <Suspense fallback={<> <div class="flex flex-col items-center justify-center mt-28 mb-28 ">
        <div class="h-12 w-12 animate-spin rounded-full mb-7 border-4 border-solid border-blue-500 border-t-transparent">
        </div>
        <span class="text-2xl  text-blue-600 ">Loading...</span>
      </div>
      </>}>
{/* git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Davlatbek624/codingbattle-2.git
git push -u origin main */}
        <Routes>
          <Route path='/' element={<>
            <PageTitle title='Home' />
            <HomePage />
          </>} />
          <Route path="/Business" element={<><PageTitle title="Business" /> <BusinessPage /> </>} > </Route>
          <Route path="/Entertainment" element={<><PageTitle title="Entertainment" />  <EntoirenmentPage /></>} > </Route>
          <Route path="/General" element={<><PageTitle title="General" /><GeneralPage /></>} >  </Route>
          <Route path="/Health" element={<><PageTitle title="Health" /> <HealthPage /> </>} ></Route>
          <Route path="/about" element={<><PageTitle title="About" /></>} > </Route>

          <Route path='*' element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  )
}

