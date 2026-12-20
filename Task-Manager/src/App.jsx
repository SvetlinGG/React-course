import LeftSidebar from "./components/LeftSidebar"
import Login from "./components/Login";
import Register from "./components/Register";
import TaskDetails from "./components/TaskDetails"
import TaskList from "./components/TaskList";
import { Route, Routes } from "react-router";


function App() {
  

  return (
    <>
    
        <div className="app">
        <LeftSidebar />
        <TaskDetails />
        <TaskList />
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
      
      </div>
    </>
  )
}

export default App
