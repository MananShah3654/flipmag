import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import Dashboard from "./pages/Dashboard";
import MagazineViewer from "./pages/MagazineViewer";
import MagazineEditor from "./pages/MagazineEditor";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/magazine/:id" element={<MagazineViewer />} />
          <Route path="/magazine/preview" element={<MagazineViewer />} />
          <Route path="/editor/:id?" element={<MagazineEditor />} />
        </Routes>
      </BrowserRouter>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1f2937',
            color: '#fff',
          },
        }}
      />
    </div>
  );
}

export default App;