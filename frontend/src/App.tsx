import { Route, Routes } from 'react-router-dom';
import './App.css';
import BlogList from './components/Blog/BlogList';
import BlogUpdatePage from './pages/BlogUpdatePage';
import BlogCreatePage from './pages/BlogCreatePage';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        <Route path='/' element={<BlogList />} />
        <Route path='/blogs/:id' element={<BlogUpdatePage />} />
        <Route path='/blog/create' element={<BlogCreatePage />} />
      </Routes>
    </>
  );
}

export default App;
