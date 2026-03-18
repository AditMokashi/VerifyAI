/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Scan from './pages/Scan';
import ReportLocked from './pages/ReportLocked';
import ReportUnlocked from './pages/ReportUnlocked';
import Alternatives from './pages/Alternatives';
import BookingConfirmation from './pages/BookingConfirmation';
import Layout from './components/Layout';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/scan" element={<Scan />} />
          <Route path="/report/locked" element={<ReportLocked />} />
          <Route path="/report/unlocked" element={<ReportUnlocked />} />
          <Route path="/alternatives" element={<Alternatives />} />
          <Route path="/booking-confirmation" element={<BookingConfirmation />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
