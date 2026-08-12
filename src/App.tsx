import { BrowserRouter, Route, Routes } from "react-router-dom"


import Navbar from "./components/layout/Navbar"

import Explore from "./pages/Explore/Explore"
import Campaign from "./pages/Campaign/Campaign"
import Issues from "./pages/Issues/Issues"
import Issue from "./pages/Issue/Issue"
import Profile from "./pages/Profile/Profile"
import NotFound from "./pages/NotFound/NotFound"


function App() {
  return (
    <BrowserRouter>
       <Navbar />
       
      <Routes>
        <Route path="/" element={<Explore />} />
        <Route path="/campaigns/:id" element={<Campaign />} />
        <Route path="/issues" element={<Issues />} />
        <Route path="/issues/:id" element={<Issue />} />
        <Route path="/profile/:username" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App