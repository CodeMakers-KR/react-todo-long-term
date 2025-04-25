import TaskMain from "./Components/TaskMain";
import ReduxProvider from "./stores/redux/ReduxStore";

function App() {
  return (
    <ReduxProvider>
      <TaskMain />
    </ReduxProvider>
  );
}

export default App;
