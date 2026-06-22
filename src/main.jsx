import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import './index.css'
import App from './App.jsx'
import About from './About.jsx'
import Home from './Home.jsx'
import Blog from './Blog.jsx';
import Setting from './Setting.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path='/about' element={<About />}></Route>
      <Route path='/home' element={<Home />}></Route>
      <Route path='/blog/:blogId' element={<Blog />}></Route>
      <Route path='/setting' element={<Setting />}></Route>
    </Routes>
  </BrowserRouter>,
)
