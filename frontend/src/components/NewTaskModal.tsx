import React, { useState, useCallback } from "react";
import { Task } from "../types";
import { createTodo } from "../api";
import { useModal } from "../context";

type Props = {
  open: boolean;
  onClose: () => void;
  onAddTask: (task: Task) => void;
  onReplaceId: (tempId: number, realId: number) => void;
  onAddFailed: (tempId: number) => void;
};

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  inset: "0",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(2,6,23,0.6)",
  zIndex: 50,
};

const modalStyle: React.CSSProperties = {
  background: "var(--card)",
  padding: 20,
  borderRadius: 12,
  width: 400,
};

const h3Style: React.CSSProperties = {
  marginTop: 0,
};

const fieldWrapperStyle: React.CSSProperties = {
  marginBottom: 10,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: 8,
  borderRadius: 6,
  border: "1px solid rgba(255,255,255,0.06)",
};

const selectStyle: React.CSSProperties = {
  width: "100%",
  padding: 8,
  borderRadius: 6,
};

const actionsWrapperStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "flex-end",
  gap: 8,
};

const buttonStyle: React.CSSProperties = {
  padding: "8px 12px",
  borderRadius: 8,
};

const createButtonStyle: React.CSSProperties = {
  ...buttonStyle,
  background: "var(--accent)",
  color: "#fff",
  border: "none",
};

export default function NewTaskModal() {
  const { open, onClose, onAddTask, onReplaceId, onAddFailed } = useModal();
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<Task["status"]>("todo");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = useCallback(async () => {
    if (!title.trim()) return alert("Title is required");

    const tempId = 201;
    const optimisticTask: Task = { id: tempId, title, status };
    onAddTask(optimisticTask);

    setSubmitting(true);
    try {
      const res = await createTodo({
        title,
        completed: status === "done",
      });

      const realId = res.data?.id || tempId;
      onReplaceId(tempId, realId);
    } catch (err) {
      onAddFailed(tempId);
    } finally {
      setSubmitting(false);
      setTitle("");
      setStatus("todo");
      onClose();
    }
  }, [title, status, onAddTask, onReplaceId, onAddFailed, onClose]);

  if (!open) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3 style={h3Style}>New Task</h3>

        <div style={fieldWrapperStyle}>
          <label>Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={fieldWrapperStyle}>
          <label>Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as Task["status"])}
            style={selectStyle}
          >
            <option value="todo">To Do</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div style={actionsWrapperStyle}>
          <button
            type="button"
            onClick={() => {
              setTitle("");
              setStatus("todo");
              onClose();
            }}
            style={buttonStyle}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            style={createButtonStyle}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}
