import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PageOne from './pages/pageOne/pageOne';
import PageTwo from './pages/pageTwo/pageTwo';

function RoutesSite() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<PageOne />} />
          <Route path="/endPage" element={<PageTwo />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default RoutesSite