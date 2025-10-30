
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/App.css';

function App(): JSX.Element {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Apartment Water Cost Split</h1>
          <p>Application setup complete! Ready for development.</p>
        </header>
        
        <main className="App-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function HomePage(): JSX.Element {
  return (
    <div className="page">
      <h2>Welcome</h2>
      <p>This is the home page of the apartment water cost allocation system.</p>
      <p>Features will be implemented according to the project plan.</p>
    </div>
  );
}

function NotFoundPage(): JSX.Element {
  return (
    <div className="page">
      <h2>404 - Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
    </div>
  );
}

export default App;