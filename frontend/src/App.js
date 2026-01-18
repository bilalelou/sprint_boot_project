import './App.css';
import { Container } from 'react-bootstrap';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavigationBar from './Components/NavigationBar';
import Bienvenue from './Components/Bienvenue';
import Voiture from './Components/Voiture';
import VoitureListe from './Components/VoitureListe';
import Footer from './Components/Footer';

function App() {
  return (
    <Router>
      <div className="App">
        <NavigationBar />
        <Container style={{ marginTop: '20px', marginBottom: '80px' }}>
          <Routes>
            <Route path="/" element={<Bienvenue />} />
            <Route path="/add" element={<Voiture />} />
            <Route path="/edit/:id" element={<Voiture />} />
            <Route path="/list" element={<VoitureListe />} />
          </Routes>
        </Container>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
