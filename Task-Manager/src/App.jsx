import LeftSidebar from "./components/LeftSidebar"
import TaskDetails from "./components/TaskDetails"
import TaskList from "./components/TaskList";
import { Route, Routes } from "react-router";


function App() {
  

  return (
    <>
    
        <div className="app">
      <Routes>
        <Route path="left-sidebar" element={<LeftSidebar />} />
        <Route path="task-details" element={<TaskDetails />} />
        <Route path="task-list" element={<TaskList />} />
      </Routes>
      
      </div>
    </>
  )
}

export default App
