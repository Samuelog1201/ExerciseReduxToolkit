import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>ToDo con Redux Toolkit</h1>
      <TaskForm />
      <TaskList />
    </div>
  );
}
