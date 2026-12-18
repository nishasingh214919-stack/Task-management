
import { useMemo, useState } from "react";
import {
    Search,
    ListTodo,
    CalendarDays,
    Filter,
    X,
    Trash2,
    Pencil,
} from "lucide-react";

const MyTasks = ({ tasks = [], onEditTask, onDeleteTask }) => {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");
    const [dateFilter, setDateFilter] = useState("All");

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const matchesSearch =
                task.title.toLowerCase().includes(search.toLowerCase()) ||
                (task.project || "").toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === "All" || task.status === statusFilter;

            const matchesPriority =
                priorityFilter === "All" || task.priority === priorityFilter;

            const dueDate = task.dueDate
                ? new Date(`${task.dueDate}T00:00:00`)
                : null;

            const matchesDate =
                dateFilter === "All" ||
                (dateFilter === "Upcoming" &&
                    dueDate &&
                    dueDate >= today &&
                    task.status !== "Completed") ||
                (dateFilter === "Overdue" &&
                    dueDate &&
                    dueDate < today &&
                    task.status !== "Completed") ||
                (dateFilter === "No Date" && !dueDate);

            return (
                matchesSearch &&
                matchesStatus &&
                matchesPriority &&
                matchesDate
            );
        });
    }, [tasks, search, statusFilter, priorityFilter, dateFilter]);

    const clearFilters = () => {
        setSearch("");
        setStatusFilter("All");
        setPriorityFilter("All");
        setDateFilter("All");
    };

    const statusStyle = (status) => {
        if (status === "Completed") return "bg-[#eafff6] text-[#11a463]";
        if (status === "In Progress") return "bg-[#EDE9FF] text-[#7C3AED]";
        return "bg-[#fdeed8] text-[#de8d14]";
    };

    const fieldClass =
        "w-full px-4 py-3 border border-[#EEEEF5] rounded-xl text-sm text-[#77768C] outline-none focus:border-[#A855F7] bg-white";

    return (
        <div className="mt-8 space-y-6">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-[#25243A]">
                        My Tasks
                    </h1>
                    <p className="text-sm text-[#9291A5] mt-1">
                        Manage, search and organize your tasks.
                    </p>
                </div>

                <span className="text-sm font-semibold text-[#A855F7] bg-[#F5EEFF] px-4 py-2 rounded-xl">
                    {filteredTasks.length} of {tasks.length} Tasks
                </span>
            </div>

            {/* Filters */}
            <div className="bg-white border border-[#EEEEF5] rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Filter size={18} className="text-[#A855F7]" />
                        <h2 className="font-bold text-[#25243A]">Filters</h2>
                    </div>

                    <button
                        onClick={clearFilters}
                        className="flex items-center gap-1 text-xs font-semibold text-[#A855F7] hover:text-[#7C3AED]"
                    >
                        <X size={14} />
                        Clear Filters
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                    <div className="relative">
                        <Search
                            size={18}
                            className="absolute left-3 top-3.5 text-[#9291A5]"
                        />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search tasks..."
                            className="w-full pl-10 pr-4 py-3 border border-[#EEEEF5] rounded-xl text-sm outline-none focus:border-[#A855F7]"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className={fieldClass}
                    >
                        <option value="All">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>

                    <select
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                        className={fieldClass}
                    >
                        <option value="All">All Priorities</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>

                    <select
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                        className={fieldClass}
                    >
                        <option value="All">All Due Dates</option>
                        <option value="Upcoming">Upcoming</option>
                        <option value="Overdue">Overdue</option>
                        <option value="No Date">No Due Date</option>
                    </select>
                </div>
            </div>

            {/* Tasks */}
            <div className="bg-white border border-[#EEEEF5] rounded-2xl overflow-hidden">
                <div className="p-5 border-b border-[#EEEEF5]">
                    <h2 className="font-bold text-[#25243A]">All Tasks</h2>
                </div>

                {filteredTasks.length === 0 ? (
                    <div className="py-14 text-center">
                        <ListTodo size={34} className="mx-auto text-[#C4B5FD]" />
                        <p className="text-[#25243A] font-semibold mt-3">
                            No tasks found
                        </p>
                        <p className="text-sm text-[#9291A5] mt-1">
                            Try adjusting your search or filters.
                        </p>
                        <button
                            onClick={clearFilters}
                            className="mt-4 text-sm font-semibold text-[#A855F7]"
                        >
                            Clear all filters
                        </button>
                    </div>
                ) : (
                    <div className="divide-y divide-[#F5F3FA]">
                        {filteredTasks.map((task) => (
                            <div
                                key={task.id}
                                className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                            >
                                <div className="min-w-0">
                                    <h3 className="font-semibold text-[#25243A] break-words">
                                        {task.title}
                                    </h3>
                                    <p className="text-xs text-[#9291A5] mt-1">
                                        {task.project}
                                    </p>
                                    <p className="text-xs text-[#9291A5] mt-2 flex items-center gap-1">
                                        <CalendarDays size={13} />
                                        {task.dueDate || "No due date"}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                    <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${statusStyle(task.status)}`}>
                                        {task.status}
                                    </span>

                                    <span className="text-xs font-semibold text-[#77768C]">
                                        {task.priority} Priority
                                    </span>


                                    <button
                                        onClick={() => onEditTask(task)}
                                        className="p-2 rounded-lg text-[#A855F7] hover:bg-[#EDE9FF] transition"
                                        title="Edit task"
                                    >
                                        <Pencil size={16} />
                                    </button>
                                    <button
                                        onClick={() => {
                                            if (window.confirm("Delete this task?")) {
                                                onDeleteTask(task.id);
                                            }
                                        }}
                                        className="p-2 rounded-lg  text-[#DB2777] hover:bg-[#FCE7F3] transition"
                                        title="Delete task"
                                    >
                                        <Trash2 size={16} />
                                    </button>

                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyTasks;
