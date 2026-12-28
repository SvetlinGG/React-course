import { useNavigate } from 'react-router';
import { useState } from 'react';
import LeftSidebar from "./components/LeftSidebar"
import Login from "./components/Login";
import Register from "./components/Register";
import TaskDetails from "./components/TaskDetails"
import TaskList from "./components/TaskList";
import { Route, Routes } from "react-router";
import Logout from './components/Logout';


function App() {

  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const userAuthHandler = (userData) => {
    console.log('User Authenticated:', userData);
    setUser(userData)
  }

  const logoutHandler = () => {
    setUser(null);
    navigate('/login');
  }
  
  

  return (
    <>
    
        <div className="app">
        <LeftSidebar />
      <Routes>
        <Route path='/' element={<TaskList />} />
        <Route path='/login' element={<Login onLogin={userAuthHandler} user={user} />} />
        <Route path='/register' element={<Register onRegister={userAuthHandler} user={user} />} />
        <Route path='/logout' element={<Logout onLogout={logoutHandler} />} />
      </Routes>
        <TaskDetails />

      </div>
    </>
  )
}

export default App
