import { Route, Routes } from 'react-router-dom';
import Header from './components/blocks/Header';
import './css/App.css';
import Footer from './components/blocks/Footer';
import LoginPage from './components/pages/Login';
import CreateBatch from './components/pages/CreateBatch'
import Dashboard from './components/pages/Dashboard';
import NotFound from './components/pages/Notfound';
import Checkpoint from './components/pages/Checkpoint';
import Delivery from './components/pages/Delivery';
import BatchList from './components/pages/BatchList';
import BatchDetail from './components/pages/BatchDetail';

function App() {

  

  return (
    <div className='container-fluid p-0'>
      <Header/>
      <Routes>
        <Route path='/' element={<Dashboard/>}/>
        <Route path='/create-batch' element={<CreateBatch/>}/>
        <Route path='/batch-list' element={<BatchList/>}/>
        <Route path='/batch/:batchNumber' element={<BatchDetail/>}/>
        <Route path='/checkpoint' element={<Checkpoint/>}/>
        <Route path='/delivery' element={<Delivery/>}/>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
