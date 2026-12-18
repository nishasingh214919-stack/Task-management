
import {
  ListTodo,
  CheckCircle2,
  Clock3,
  AlertCircle,
} from "lucide-react";

import StatCard from "../components/StatCard";
import RecentTasks from "../components/RecentTasks";
import ProjectProgress from "../components/ProjectProgress";

const Dashboard = ({ tasks = [], onDeleteTask ,  onEditTask,}) => {
  const today = new Date().toISOString().split("T")[0];

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const overdueTasks = tasks.filter(
    (task) =>
      task.dueDate &&
      task.dueDate < today &&
      task.status !== "Completed"
  ).length;

  
const stats = [
  {
    title: "Total Tasks",
    value: totalTasks,
    change: "All tasks",
    icon: ListTodo,
    cardBg: "#F3E8FF",
    iconBg: "#E9D5FF",
    iconColor: "#9333EA",
  },
  {
    title: "Completed Tasks",
    value: completedTasks,
    change: "Completed",
    icon: CheckCircle2,
    cardBg: "#EAF8F0",
    iconBg: "#D1FAE0",
    iconColor: "#15803D",
  },
  {
    title: "In Progress",
    value: inProgressTasks,
    change: "Active tasks",
    icon: Clock3,
    cardBg: "#FFF3E8",
    iconBg: "#FED7AA",
    iconColor: "#C2410C",
  },
  {
    title: "Overdue Tasks",
    value: overdueTasks,
    change: "Needs attention",
    icon: AlertCircle,
    cardBg: "#FCEBF0",
    iconBg: "#FBCFE8",
    iconColor: "#BE185D",
  },
];


  return (
    <div className="mt-8">

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Recent Tasks + Project Progress */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-7">

        <div className="xl:col-span-2 min-w-0">
          <RecentTasks tasks={tasks} onDeleteTask={onDeleteTask}  onEditTask={onEditTask}/>
        </div>

        <div className="min-w-0">
          <ProjectProgress />
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
