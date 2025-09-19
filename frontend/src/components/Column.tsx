import React from "react";
import { Droppable } from "react-beautiful-dnd";
import TaskCard from "./TaskCard";
import { Task } from "../types";
import NewTaskModal from "./NewTaskModal";
import { useModal } from "../context";

const columnStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  height: "100%",
  alignItems: "flex-start",
  padding: "12px",
  gap: "10px",
  width: "344px",
  background: "#F8FAFC",
  borderRadius: "32px",
  flex: "none",
  order: 0,
  flexGrow: 1,
};

function getColumnBackground(status: string) {
  switch (status) {
    case "To Do":
      return "#4F46E5";
    case "In Progress":
      return "#22C55E";
    case "Done":
      return "#F59E0B";
    default:
      return "#4F46E5";
  }
}

const columnTitleStyle: React.CSSProperties = {
  height: "22px",
  fontFamily: "'Plus Jakarta Sans', sans-serif",
  fontStyle: "normal",
  fontWeight: 700,
  fontSize: "16px",
  lineHeight: "22px",
  letterSpacing: "-0.007em",
  color: "#FFFFFF",
  flex: "none",
  order: 1,
  flexGrow: 1,
};

const buttonStyle = {
  backgroundColor: "transparent",
  color: "#fff",
  border: "none",
  padding: "8px 12px",
  borderRadius: 8,
  cursor: "pointer",
  fontSize: 30,
  fontWeight: "normal",
  order: 2,
};

const droppableStyle = (isDraggingOver: boolean) => ({
  flex: 1,
  overflowY: "auto",
  borderRadius: 8,
  background: isDraggingOver ? "rgba(124,58,237,0.08)" : "transparent",
});

export default function Column({
  id,
  title,
  tasks,
  onRemove,
}: {
  id: Task["status"];
  title: string;
  tasks: Task[];
  onRemove: (id: number) => void;
}) {
  const { onOpen } = useModal();
  const headerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    padding: "8px 12px 8px 8px",
    gap: "12px",
    width: "320px",
    height: "48px",
    borderRadius: "99999px",
    background: getColumnBackground(title),
    flex: "none",
    order: 0,
    alignSelf: "stretch",
    flexGrow: 0,
  };

  const columnCountStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: "6px 12px",
    gap: "8px",
    width: "41px",
    height: "32px",
    background: "#FFFFFF",
    borderRadius: "1234px",
    flex: "none",
    order: 0,
    flexGrow: 0,
    color: getColumnBackground(title),
  };
  return (
    <section className="column" style={columnStyle}>
      {/* Column header */}
      <div style={headerStyle}>
        <div className="column-count" style={columnCountStyle}>
          {tasks.length}
        </div>
        <div className="column-title" style={columnTitleStyle}>
          {title}
        </div>
        <button onClick={onOpen} style={buttonStyle}>
          +
        </button>
      </div>

      {/* Scrollable droppable area */}
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            style={droppableStyle(snapshot.isDraggingOver)}
          >
            {tasks.length === 0 && <div className="empty">No tasks</div>}
            {tasks.map((task, idx) => (
              <TaskCard
                key={task.id}
                task={task}
                index={idx}
                onRemove={() => onRemove(task.id)}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
      <NewTaskModal />
    </section>
  );
}
