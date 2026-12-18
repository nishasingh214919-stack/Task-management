
import { useState } from "react";
import {
  Clock3,
  CircleCheck,
  CircleDashed,
  CalendarDays,
  Pencil,
  Trash2,
  GripVertical,
} from "lucide-react";

const columns = [
  {
    title: "Pending",
    color: "#A855F7",
    icon: CircleDashed,
  },
  {
    title: "In Progress",
    color: "#9333EA",
    icon: Clock3,
  },
  {
    title: "Completed",
    color: "#7C3AED",
    icon: CircleCheck,
  },
];

const KanbanBoard = ({
  tasks = [],
  onEditTask,
  onDeleteTask,
  onStatusChange,
}) => {
  const [draggedTask, setDraggedTask] = useState(null);

  const handleDrop = (status) => {
    if (draggedTask) {
      onStatusChange(draggedTask, status);
      setDraggedTask(null);
    }
  };

  return (
    <div className="mt-8 space-y-6">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#25243A]">
          Kanban Board
        </h1>
        <p className="text-sm text-[#9291A5] mt-1">
          Organize and track your tasks visually.
        </p>
      </div>

      {/* Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-start">

        {columns.map((column) => {
          const Icon = column.icon;

          const columnTasks = tasks.filter(
            (task) => task.status === column.title
          );

          return (
            <div
              key={column.title}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(column.title)}
              className="bg-[#F1EDFA] rounded-2xl p-4 min-w-0"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Icon size={19} style={{ color: column.color }} />

                  <h2 className="font-bold text-[#25243A]">
                    {column.title}
                  </h2>
                </div>

                <span className="bg-white text-[#A855F7] text-xs font-bold px-3 py-1 rounded-full">
                  {columnTasks.length}
                </span>
              </div>

              {/* Task Cards */}
              <div className="space-y-4 min-h-[150px]">
                {columnTasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={() => setDraggedTask(task.id)}
                    onDragEnd={() => setDraggedTask(null)}
                    className="bg-white rounded-xl p-4 border border-[#EEEEF5] shadow-sm cursor-grab active:cursor-grabbing"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="text-sm font-bold text-[#25243A] break-words">
                        {task.title}
                      </h3>

                      <GripVertical
                        size={17}
                        className="text-[#C4B5FD] shrink-0"
                      />
                    </div>

                    {task.description && (
                      <p className="text-xs text-[#9291A5] mt-2 line-clamp-2">
                        {task.description}
                      </p>
                    )}

                    <p className="text-xs text-[#9291A5] mt-3">
                      {task.project}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 mt-4">
                      <span className="text-xs font-semibold text-[#A855F7] bg-[#F5EEFF] px-2.5 py-1 rounded-full">
                        {task.priority}
                      </span>

                      {task.dueDate && (
                        <span className="text-xs text-[#9291A5] flex items-center gap-1">
                          <CalendarDays size={13} />
                          {task.dueDate}
                        </span>
                      )}
                    </div>

                    {/* Mobile and desktop status change */}
                    <div className="mt-4">
                      <select
                        value={task.status}
                        onChange={(e) =>
                          onStatusChange(task.id, e.target.value)
                        }
                        className="w-full text-xs text-[#A855F7] bg-[#F5EEFF] rounded-lg px-3 py-2 outline-none border border-[#EDE9FF]"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-2 mt-3 pt-3 border-t border-[#EEEEF5]">
                      <button
                        onClick={() => onEditTask(task)}
                        className="p-2 rounded-lg text-[#A855F7] hover:bg-[#EDE9FF]"
                        title="Edit task"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        onClick={() => {
                          if (window.confirm("Delete this task?")) {
                            onDeleteTask(task.id);
                          }
                        }}
                        className="p-2 rounded-lg text-[#DB2777] hover:bg-[#FCE7F3]"
                        title="Delete task"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}

                {columnTasks.length === 0 && (
                  <div className="border-2 border-dashed border-[#D9C8F5] rounded-xl py-10 text-center">
                    <p className="text-xs text-[#9291A5]">
                      No tasks here yet
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
};

export default KanbanBoard;
