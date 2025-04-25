import TaskMain from "./Components/TaskMain";
import ToolkitProvider from "./stores/redux/ToolkitStore";

function App() {
  return (
    <ToolkitProvider>
      <TaskMain />
    </ToolkitProvider>
  );
}

export default App;
