import LeftSidebar from "./components/LeftSidebar"
import TaskDetails from "./components/TaskDetails"
import TaskList from "./components/TaskList"


function App() {
  

  return (
    <>
    
        <div className="app">
      <LeftSidebar />

      <TaskList />

      <TaskDetails />
      </div>
    </>
  )
}

export default App
