import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import RdvList from './components/RdvList';
import AddRdv from './components/AddRdv';
import EditRdv from './components/EditRdv';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<RdvList />} />
          <Route path="/add" element={<AddRdv />} />
          <Route path="/edit/:id" element={<EditRdv />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
