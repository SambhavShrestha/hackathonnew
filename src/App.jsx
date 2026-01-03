import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ActiveLoans from './pages/ActiveLoans';
import  { Notices } from './pages/Notices';
import Contacts from './pages/Contacts';

const App = () => {
  return(
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* If you want /activeloans as well, add this too */}
        <Route path="/activeloans" element={<ActiveLoans />} />
        <Route path="/notices" element={<Notices />} />
        <Route path="/contacts" element={<Contacts />} />

      </Routes>
    </>
  )
}

export default App;