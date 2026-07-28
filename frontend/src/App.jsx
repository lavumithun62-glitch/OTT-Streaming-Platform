import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Movies from "./pages/Movies";
import Dashboard from "./pages/Dashboard";
import Subscription from "./pages/Subscription";
import APIKeys from "./pages/APIKeys";
import Favorites from "./pages/Favorites";
import WatchHistory from "./pages/WatchHistory";
import ContinueWatching from "./pages/ContinueWatching";
import Stream from "./pages/Stream";
import Admin from "./pages/Admin";
import AddMovie from "./pages/AddMovie";
import EditMovie from "./pages/EditMovie";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/movies" element={<Movies />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/apikeys" element={<APIKeys />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/watch-history" element={<WatchHistory />} />
        <Route path="/continue-watching" element={<ContinueWatching />} />

        <Route path="/stream/:id" element={<Stream />} />

        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/add" element={<AddMovie />} />
        <Route path="/admin/edit/:id" element={<EditMovie />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;