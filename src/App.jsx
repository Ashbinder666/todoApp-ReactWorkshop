import SidebarContent from "./sidebar/SidebarContent"
import TaskContent from "./tasks/TaskContent"
import Theme from "./sidebar/Theme"
 
function App() {
 
 
  return (
    <>
     <div className="d-flex">
      <div style={{width:'250px'}}>
        <Theme/>
        <SidebarContent/>
      </div>
      <div className="flex-grow-1">
        <TaskContent/>
 
      </div>
     </div>
    </>
  )
}
 
export default App