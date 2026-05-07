import React from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Marvel from "./pages/Marvel";
import DC from "./pages/DC";
import Detail from "./pages/Detail";

import Navbar from "./components/Navbar";

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/marvel"
          element={<Marvel />}
        />

        <Route
          path="/dc"
          element={<DC />}
        />

        <Route
          path="/hero/:id"
          element={<Detail />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;