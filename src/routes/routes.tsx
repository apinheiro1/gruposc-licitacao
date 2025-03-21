import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Page1 from '../pages/page1/Page1';
import Page2 from '../pages/page2/Page2';

const AppRoutes = () => (
  <BrowserRouter basename="/licitacao">
    <Routes>
      <Route path="/" element={<Page1 />} />
      <Route path="page1" element={<Page1 />} />
      <Route path="/page1/:id" element={<Page1 />} />
      <Route path="page2" element={<Page2 />} />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
