
import { CalendarDays, Trash2, Pencil } from "lucide-react";

const RecentTasks = ({ tasks = [], onDeleteTask, onEditTask, }) => {
    const displayTasks = [...tasks].reverse().slice(0, 5);

    const getStatusStyle = (status) => {
        if (status === "Completed") {
            return "bg-[#eafff6] text-[#11a463]";
        }
        if (status === "In Progress") {
            return "bg-[#EDE9FF] text-[#7C3AED]";
        }
        return "bg-[#fdeed8] text-[#de8d14]";
    };

    const getPriorityStyle = (priority) => {
        if (priority === "High") return "text-[#DB2777]";
        if (priority === "Medium") return "text-gray-600";
        return "text-[#9291A5]";
    };

    return (
        <div className="bg-white rounded-2xl border border-[#EEEEF5] p-5 sm:p-6">
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h2 className="text-lg font-bold text-[#25243A]">
                        Recent Tasks
                    </h2>
                    <p className="text-sm text-[#9291A5] mt-1">
                        Your latest task activities
                    </p>
                </div>
                <span className="text-sm text-[#A855F7] font-semibold">
                    {tasks.length} Tasks
                </span>
            </div>

            {displayTasks.length === 0 ? (
                <div className="py-12 text-center">
                    <p className="text-[#9291A5] text-sm">
                        No tasks available yet.
                    </p>
                    <p className="text-[#A855F7] text-sm mt-1">
                        Create your first task!
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[570px] text-left">
                        <thead>
                            <tr className="border-b border-[#EEEEF5] text-xs text-[#9291A5]">
                                <th className="py-3 font-medium">Task</th>
                                <th className="py-3 font-medium">Due Date</th>
                                <th className="py-3 font-medium">Priority</th>
                                <th className="py-3 font-medium">Status</th>
                                <th className="py-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {displayTasks.map((task) => (
                                <tr
                                    key={task.id}
                                    className="border-b border-[#F5F3FA] last:border-0"
                                >
                                    <td className="py-4 pr-3">
                                        <p className="text-sm font-semibold text-[#25243A]">
                                            {task.title}
                                        </p>
                                        <p className="text-xs text-[#9291A5] mt-1">
                                            {task.project}
                                        </p>
                                    </td>

                                    <td className="py-4 text-xs text-[#77768C]">
                                        <span className="flex items-center gap-1.5">
                                            <CalendarDays size={14} />
                                            {task.dueDate || "No date"}
                                        </span>
                                    </td>

                                    <td className={`py-4 text-xs font-semibold ${getPriorityStyle(task.priority)}`}>
                                        {task.priority}
                                    </td>

                                    <td className="py-4">
                                        <span className={`px-2.5 py-1.5 rounded-full text-xs font-medium ${getStatusStyle(task.status)}`}>
                                            {task.status}
                                        </span>
                                    </td>

                                    <td className="py-4 text-right">
                                        <button
                                            onClick={() => onEditTask(task)}
                                            className="p-2 rounded-lg text-[#A855F7] hover:bg-[#EDE9FF] transition"
                                            title="Edit task"
                                        >
                                            <Pencil size={16} />
                                        </button>
                                        <button
                                            onClick={() => {
                                                if (window.confirm("Are you sure you want to delete this task?")) {
                                                    onDeleteTask(task.id);
                                                }
                                            }}
                                            className="p-2 rounded-lg  text-[#DB2777] hover:bg-[#FCE7F3] transition"
                                            title="Delete task"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default RecentTasks;
