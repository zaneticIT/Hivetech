import React, { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import NewTaskModal from "./components/NewTaskModal";
import Board from "./components/Board";
import { Task } from "./types";
import { SignJWT } from "jose";
import { createTodo, getTodos, removeTodo, updateTodo } from "./api";
import { ModalProvider } from "./context";

const STORAGE_KEY = "mini-kanban-tasks-v1";

export default function App() {
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("token")
  );

  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const loadTasks = async () => {
      let initialTasks: Task[] = [];

      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) initialTasks = JSON.parse(raw);
      } catch {}

      try {
        let apiTasks: Task[];
        const res = getTodos(18).then((body) => {
          apiTasks = body.map((t: any) => ({
            id: t.id,
            title: t.title,
            status: t.completed
              ? "done"
              : t.id % 3 === 0
              ? "todo"
              : t.id % 3 === 1
              ? "inprogress"
              : "done",
          }));

          const mergedTasks = [
            ...initialTasks,
            ...apiTasks.filter(
              (t) => !initialTasks.some((lt) => lt.id === t.id)
            ),
          ];

          setTasks(mergedTasks);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(mergedTasks));
        });
      } catch (e) {
        console.error("Failed to fetch tasks, using localStorage", e);
        setTasks(initialTasks);
      }
    };

    loadTasks();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {}
  }, [tasks]);

  const handleLoginLogout = useCallback(async () => {
    if (isLoggedIn) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      return;
    }

    const secret = new TextEncoder().encode("hivetech");

    const token = await new SignJWT({ user: "guest" })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("1h")
      .sign(secret);

    localStorage.setItem("token", token);
    setIsLoggedIn(true);
  }, [isLoggedIn]);

  const linkStyle = useCallback(
    (path: string) => ({
      color: location.pathname === path ? "var(--accent)" : "var(--text)",
      textDecoration: "none",
    }),
    [location.pathname]
  );

  const handleAddTask = useCallback((task: Task) => {
    setTasks((prev) => [...prev, task]);
    createTodo(task);
  }, []);

  const handleReplaceId = useCallback((tempId: number, realId: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === tempId ? { ...t, id: prev.length++ } : t))
    );
  }, []);

  const handleAddFailed = useCallback((tempId: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== tempId));
    alert("Failed to create task!");
  }, []);

  const handleMoveTask = useCallback(
    (taskId: number, status: Task["status"]) => {
      let task: any = undefined;
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id === taskId) {
            task = t;
            return { ...t, status };
          } else {
            return t;
          }
        })
      );
      updateTodo(taskId, {
        ...task,
        completed: task.status === "done" ? true : false,
      });
    },
    []
  );

  const handleRemoveTask = useCallback((taskId: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    removeTodo(taskId);
  }, []);

  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  };
  const linkContainerStyle = { display: "flex", gap: 12 };

  const buttonStyle = {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: "10px 16px",
    gap: "8px",
    width: "99px",
    height: "40px",
    background: "#4F46E5",
    borderRadius: "1234px",
    flex: "none",
    order: 1,
    flexGrow: 0,
    color: "#F8FAFC",
  };

  return (
    <ModalProvider
      value={{
        open,
        onClose: () => setOpen(false),
        onOpen: () => setOpen(true),
        onAddTask: handleAddTask,
        onReplaceId: handleReplaceId,
        onAddFailed: handleAddFailed,
      }}
    >
      <div className="app">
        <nav style={navStyle}>
          <div style={linkContainerStyle}>
            <Link to="/" style={linkStyle("/")}>
              <button style={buttonStyle}>Home</button>
            </Link>
            <Link to="/settings" style={linkStyle("/settings")}>
              <button style={buttonStyle}>Settings</button>
            </Link>
          </div>

          <div style={linkContainerStyle}>
            <button onClick={handleLoginLogout} style={buttonStyle}>
              {isLoggedIn ? "Logout" : "Login"}
            </button>
          </div>
        </nav>

        <Board
          tasks={tasks}
          onMoveTask={handleMoveTask}
          onRemoveTask={handleRemoveTask}
          open={open}
          onClose={() => setOpen(false)}
          onAddTask={handleAddTask}
          onReplaceId={handleReplaceId}
          onAddFailed={handleAddFailed}
        />

        <footer className="footer">Built with ❤️</footer>
      </div>
    </ModalProvider>
  );
}
