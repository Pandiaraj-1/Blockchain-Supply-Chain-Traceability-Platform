import { Route, Routes } from 'react-router-dom';
import Header from './components/blocks/Header';
import './css/App.css';
import Footer from './components/blocks/Footer';
import LoginPage from './components/pages/Login';
import NotFound from './components/pages/Notfound';
import Checkpoint from './components/pages/Checkpoint';
import URNList from './components/pages/URNList'
import BatchList from './components/pages/BatchList';
import BatchDetail from './components/pages/backup/BatchDetail';
import ContainerDetail from './components/pages/ContainerDetail';
import CreateUser from './components/pages/CreateUser';
import UserList from './components/pages/UserList';
import UserDetail from './components/pages/UserDetail';
import DeviceList from './components/pages/DeviceList';
import DeviceDetail from './components/pages/DeviceDetailss';
import { useContext } from 'react';
import { Dcontext } from './context/DataContext';
import LoadingPage from './components/pages/Loading';
import AccessDenied from './components/pages/AccessDenied';
import CreateContainer from './components/pages/CreateContainer';
import CreateDrugData from './components/pages/CreateDrug';
import DrugList from './components/pages/DrugList';
import GeoTracking from './components/pages/GeoTracking';
import EmailStatus from './components/pages/EmailStatus';

function App() {

  const {isAuth, isAdmin, isManufacturer, isCheckpoint1, isCheckpoint2, currentUser} = useContext(Dcontext)

  if(isAuth===null||isAdmin===null){
    return(
      <div>
        <Header/>
        <LoadingPage/>
        <Footer/>
      </div>
    )
  }
  else{
    return (
      <div className='container-fluid p-0 position-relative'>
        <Header/>
        <Routes>
          <Route path='/login' element={<LoginPage/>}/>

          <Route path='/' element={isAuth ? (isAdmin ? <URNList /> : <BatchList />) : <LoginPage />} />
          <Route path='/batch-list' element={isAuth?<BatchList/>:<LoginPage/>}/>
          <Route path='/batch/:batchNumber' element={isAuth?<BatchDetail/>:<LoadingPage/>}/>
          <Route path='/container/:containerId' element={isAuth?<ContainerDetail/>:<LoadingPage/>}/>
          <Route path='/geo' element={isAuth?<GeoTracking/>:<LoadingPage/>}/>

          <Route path='/create-batch' element={isManufacturer?<CreateContainer/>:<AccessDenied/>}/>
          <Route path='/drugs' element={isManufacturer?<CreateDrugData/>:<AccessDenied/>}/>

          <Route path='/checkpoint' element={(isCheckpoint1===true||isCheckpoint2===true)?<Checkpoint/>:<AccessDenied/>}/>


          <Route path='/create-user' element={(isAuth&&isAdmin)?<CreateUser/>:<AccessDenied/>}/>
          <Route path='/user-list' element={(isAuth&&isAdmin)?<UserList/>:<AccessDenied/>}/>
          <Route path='/user/:userId' element={(isAuth&&isAdmin)?<UserDetail/>:<AccessDenied/>}/>
          <Route path='/drug-list' element={(isAuth&&isAdmin)?<DrugList/>:<AccessDenied/>}/>
          <Route path='/device-list' element={(isAuth&&isAdmin)?<DeviceList/>:<AccessDenied/>}/>
          <Route path='/devices/:deviceId' element={(isAuth)?<DeviceDetail/>:<AccessDenied/>}/>
          <Route path='/email-status' element={(isAuth&&isAdmin)?<EmailStatus/>:<AccessDenied/>}/>

          <Route path='*' element={<NotFound/>}/>
        </Routes>
        <Footer/>
        {currentUser!==null&&<div className='position-fixed bottom-0 end-0 bg-primary p-1 rounded'>
          <p className='m-0'><b>{currentUser.role}:</b> {currentUser.username}</p>
        </div>}
      </div>
    );
  }
  


}

export default App;
