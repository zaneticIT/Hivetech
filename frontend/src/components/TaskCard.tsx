import React from "react";
import { Draggable } from "react-beautiful-dnd";
import { Task } from "../types";
import { FaTrash } from "react-icons/fa";

const taskCardStyle = (isDragging: boolean, draggableStyle: any) => ({
  ...draggableStyle,
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px",
  gap: "16px",
  width: "320px",
  height: "190px",
  background: isDragging ? "var(--accent)" : "var(--glass)",
  backgroundColor: "white",
  color: isDragging ? "#fff" : "inherit",
  border: "1px solid #E2E8F0",
  boxShadow:
    "0px 4px 8px -2px rgba(23, 23, 23, 0.1), 0px 2px 4px -2px rgba(23, 23, 23, 0.06)",
  borderRadius: "16px",
  flex: "none",
  order: 0,
  alignSelf: "stretch",
  flexGrow: 0,
  userSelect: "none",
  marginBottom: 8,
});

const innerContainerStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: "0px",
  gap: "8px",
  width: "296px",
  height: "82px",
  flex: "none",
  order: 1,
  alignSelf: "stretch",
  flexGrow: 0,
  color: "#1E293B",
};

const innerTextStyle = {
  width: "296px",
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontStyle: "normal",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "160%",
  color: "#475569",
  flex: "none",
  order: 1,
  alignSelf: "stretch",
  flexGrow: 0,
};

const removeButtonStyle = {
  background: "transparent",
  border: "none",
  cursor: "pointer",
  fontSize: "1.2rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "red",
};

export default function TaskCard({
  task,
  index,
  onRemove,
}: {
  task: Task;
  index: number;
  onRemove: (taskId: number) => void;
}) {
  return (
    <Draggable draggableId={String(task.id)} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="task"
          style={taskCardStyle(
            snapshot.isDragging,
            provided.draggableProps.style
          )}
        >
          <div style={innerContainerStyle}>
            <h4 className="task-title">{task.title}</h4>
            <div>
              <div style={innerTextStyle}>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Qui ex
                assumenda quisquam voluptatum voluptatem ratione reiciendis
                magni.
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button
                  onClick={() => onRemove(task.id)}
                  style={removeButtonStyle}
                >
                  <FaTrash size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
