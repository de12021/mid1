import logo from './logo.svg';
import './App.css';
import {Route,  Routes} from 'react-router-dom'
import ProductPage from './pages/ProductsPage/ProductsPage'
import ProductDetailsPage from './pages/ProductDetailsPage/ProductDetailsPage'

function App() {
  return (
    <Routes>
      <Route path='/' element={<ProductPage />}/>
      <Route path='/products/:id' element={<ProductDetailsPage />}/>
    </Routes>
  );
}

export default App;
