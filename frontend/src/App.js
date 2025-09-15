import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import VideoViewer from "./components/VideoViewer";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<VideoViewer />} />
          <Route path="/video/:id" element={<VideoViewer />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;