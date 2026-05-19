import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [token, setToken] = useState(localStorage.getItem("token"));

  const [tasks, setTasks] = useState([]);

  const [taskTitle, setTaskTitle] = useState("");
  const API = "http://localhost:5001/api";
  const submitAuth = async () => {
    try {
      const url = isLogin
        ? `${API}/auth/login`
        : `${API}/auth/register`;

      const res = await axios.post(url, form);

      if (isLogin) {
        localStorage.setItem("token", res.data.token);
        setToken(res.data.token);
        fetchTasks(res.data.token);
      } else {
        alert("Registered Successfully");
        setIsLogin(true);
      }
    } catch (error) {
  console.log(error);

  alert(
    error?.response?.data?.message ||
    "Server not responding or network error"
  );
}
  };

  const fetchTasks = async (tok = token) => {
    const res = await axios.get(`${API}/tasks`, {
      headers: { Authorization: tok }
    });

    setTasks(res.data);
  };

  const addTask = async () => {
    await axios.post(
      `${API}/tasks`,
      { title: taskTitle },
      { headers: { Authorization: token } }
    );

    setTaskTitle("");
    fetchTasks();
  };

  const toggleTask = async (id) => {
    await axios.put(
      `${API}/tasks/${id}`,
      {},
      { headers: { Authorization: token } }
    );

    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/tasks/${id}`, {
      headers: { Authorization: token }
    });

    fetchTasks();
  };

  if (!token) {
    return (
      <div className="container">
        <h1>Task Manager</h1>

        {!isLogin && (
          <input
            placeholder="Name"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
        )}

        <input
          placeholder="Email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button onClick={submitAuth}>
          {isLogin ? "Login" : "Register"}
        </button>

        <p onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Create new account" : "Already have account?"}
        </p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <div className="task-input">
        <input
          placeholder="Enter Task"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
        />

        <button onClick={addTask}>Add</button>
      </div>

      <button onClick={fetchTasks}>Load Tasks</button>

      {tasks.map((task) => (
        <div className="task" key={task._id}>
          <span
            style={{
              textDecoration: task.completed ? "line-through" : "none"
            }}
          >
            {task.title}
          </span>

          <div>
            <button onClick={() => toggleTask(task._id)}>Done</button>
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;