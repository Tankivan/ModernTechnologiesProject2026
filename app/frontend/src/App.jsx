import "./App.css"
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { Blogs } from "./pages/Blogs";
import { EnterForm } from "./pages/Enter";
import { Home } from "./pages/home";
import { RegistrationForm } from "./pages/Registration";




function App() {


  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Blogs" element={<Blogs />} />
        <Route path="/Enter" element={<EnterForm />} />
        <Route path="/Registration" element={<RegistrationForm />} />
      </Routes>
    </Router>
  )

}

export default App;
