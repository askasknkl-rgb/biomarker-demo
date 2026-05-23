/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Screening from './pages/Screening';
import Results from './pages/Results';
import { ScreeningProvider } from './context/ScreeningContext';

export default function App() {
  return (
    <BrowserRouter>
      <ScreeningProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/screening" element={<Screening />} />
            <Route path="/results" element={<Results />} />
          </Routes>
        </Layout>
      </ScreeningProvider>
    </BrowserRouter>
  );
}
