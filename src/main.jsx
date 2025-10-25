import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css";

import Layout from "./Components/Layout/Layout.jsx";
import Chaeck from "./Components/chaeck/Chaeck.jsx";
import About from "./Components/about/About.jsx";
import Home from "./Components/Home/Home.jsx";
import Contact from "./Components/contact/contact.jsx";
import User from "./Components/User/User.jsx";
import Github from "./Components/Github/Github.jsx";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout />}>

        <Route path="home" element={<Home />} />
        <Route path="chack" element={<Chaeck />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="user/:userId" element={<User />} />
        <Route path="github" element={<Github />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
