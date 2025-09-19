import React from "react";
import Column from "./Column";
import { DragDropContext, DropResult } from "react-beautiful-dnd";
import { Task } from "../types";

type BoardProps = {
  tasks: Task[];
  onMoveTask: (taskId: number, status: Task["status"]) => void;
  onRemoveTask: (taskId: number) => void;
  open: boolean;
  onClose: (open: boolean) => void;
  onAddTask: (task: Task) => void;
  onReplaceId: (tempId: number, realId: number) => void;
  onAddFailed: (tempId: number) => void;
};

export default function Board({
  tasks,
  onMoveTask,
  onRemoveTask,
  open,
  onClose,
  onAddTask,
  onReplaceId,
  onAddFailed,
}: BoardProps) {
  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    onMoveTask(
      Number(result.draggableId),
      result.destination.droppableId as Task["status"]
    );
  };

  const columns: { id: Task["status"]; title: string }[] = [
    { id: "todo", title: "To Do" },
    { id: "inprogress", title: "In Progress" },
    { id: "done", title: "Done" },
  ];

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="board">
        {columns.map((col) => (
          <Column
            key={col.id}
            id={col.id}
            title={col.title}
            tasks={tasks.filter((t) => t.status === col.id)}
            onRemove={onRemoveTask}
          />
        ))}
      </div>
    </DragDropContext>
  );
}
