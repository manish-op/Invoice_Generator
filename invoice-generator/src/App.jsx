import { useState } from "react";

import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menubar from "./components/MenuBar";
import { Toaster } from "react-hot-toast";
import MainPage from "./pages/MainPage";
import Dashboard from "./pages/Dashboard";
import LandingPage from "./pages/LandingPage/LandingPage";
import PreviewPage from "./components/PreviewPage";
import { AppContextProvider } from "./context/AppContext";

function App() {
  return (
    <AppContextProvider>
      <BrowserRouter>
        <Menubar />
        <Toaster />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/generate" element={<MainPage />} />
          <Route path="/preview" element={<PreviewPage />} />
        </Routes>
      </BrowserRouter>
    </AppContextProvider>
  );
}

export default App;
