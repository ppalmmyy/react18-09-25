import './App.css';
import { BrowserRouter, Routes, Route,Link} from 'react-router-dom';
import Bmi from './bmi';
import Hello from './Hello';
import Home from './Home';
import About from './about';
import List from './List';

function App() {
  return (
    <>
    
    <BrowserRouter>
      <div>
        <h1>Welcome to my Website</h1>
        <ul>
          <li><Link to = "/" >Home</Link></li>
          <li><Link to = "/bmi" > Bmi Calculator</Link></li>
          <li><Link to = "/Hello" > Hello </Link></li>
          <li><Link to="/Hello?name=Nutta&surname=Nammuang">Hello Nutta</Link></li>
          <li><Link to = "/about" > About Me</Link></li>
          
        </ul>
        
      </div>

      <Routes>
        <Route path="/" element={<List />} />
        <Route path="/bmi" element={<Bmi />} />
        <Route path="/Hello" element={<Hello />} />
        <Route path="/Hello/:n" element={<Hello />} />
        <Route path="/Hello/:n/:m" element={<Hello />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
