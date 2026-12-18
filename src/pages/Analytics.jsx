
import {
  BarChart3,
  CheckCircle2,
  Clock3,
  ListTodo,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

const Analytics = ({ tasks = [] }) => {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const high = tasks.filter(
    (task) => task.priority === "High"
  ).length;

  const medium = tasks.filter(
    (task) => task.priority === "Medium"
  ).length;

  const low = tasks.filter(
    (task) => task.priority === "Low"
  ).length;

  const completion = total
    ? Math.round((completed / total) * 100)
    : 0;

  const stats = [
    {
      title: "Total Tasks",
      value: total,
      icon: ListTodo,
      color: "#A855F7",
      bg: "#F3E8FF",
    },
    {
      title: "Completed",
      value: completed,
      icon: CheckCircle2,
      color: "#9333EA",
      bg: "#F5EEFF",
    },
    {
      title: "In Progress",
      value: inProgress,
      icon: Clock3,
      color: "#7C3AED",
      bg: "#EDE9FF",
    },
    {
      title: "Pending",
      value: pending,
      icon: AlertCircle,
      color: "#C084FC",
      bg: "#FAF5FF",
    },
  ];

  const projectNames = [
    "Website Redesign",
    "Mobile App",
    "Marketing Campaign",
  ];

  const projects = projectNames.map((name) => {
    const projectTasks = tasks.filter(
      (task) => task.project === name
    );

    const done = projectTasks.filter(
      (task) => task.status === "Completed"
    ).length;

    return {
      name,
      total: projectTasks.length,
      completed: done,
      progress: projectTasks.length
        ? Math.round((done / projectTasks.length) * 100)
        : 0,
    };
  });

  const priorities = [
    { name: "High", value: high, color: "#A855F7" },
    { name: "Medium", value: medium, color: "#9333EA" },
    { name: "Low", value: low, color: "#C084FC" },
  ];

  return (
    <div className="mt-8 space-y-7">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#25243A]">
          Analytics
        </h1>
        <p className="text-sm text-[#9291A5] mt-1">
          Track your productivity and task performance.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white border border-[#EEEEF5] rounded-2xl p-5"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: stat.bg }}
              >
                <Icon size={22} style={{ color: stat.color }} />
              </div>

              <p className="text-sm text-[#9291A5] mt-4">
                {stat.title}
              </p>

              <h2 className="text-2xl font-bold text-[#25243A] mt-1">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Completion Overview */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        <div className="bg-white border border-[#EEEEF5] rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#F3E8FF] flex items-center justify-center">
              <TrendingUp size={22} className="text-[#A855F7]" />
            </div>

            <div>
              <h2 className="font-bold text-[#25243A]">
                Task Completion
              </h2>
              <p className="text-xs text-[#9291A5]">
                Overall productivity
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div>
              <h3 className="text-4xl font-bold text-[#A855F7]">
                {completion}%
              </h3>
              <p className="text-sm text-[#9291A5] mt-2">
                Tasks completed
              </p>
            </div>

            <div className="w-24 h-24 rounded-full border-[10px] border-[#F1EDFA] flex items-center justify-center relative">
              <div
                className="absolute inset-[-10px] rounded-full"
                style={{
                  background: `conic-gradient(#A855F7 ${completion}%, #F1EDFA 0)`,
                  mask: "radial-gradient(farthest-side, transparent calc(100% - 10px), black calc(100% - 9px))",
                  WebkitMask:
                    "radial-gradient(farthest-side, transparent calc(100% - 10px), black calc(100% - 9px))",
                }}
              />
              <CheckCircle2 size={30} className="text-[#A855F7]" />
            </div>
          </div>

          <div className="mt-8 w-full h-3 rounded-full bg-[#F1EDFA] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#A855F7] transition-all duration-500"
              style={{ width: `${completion}%` }}
            />
          </div>

          <p className="text-xs text-[#9291A5] mt-3">
            {completed} completed out of {total} total tasks
          </p>
        </div>

        {/* Priority */}
        <div className="bg-white border border-[#EEEEF5] rounded-2xl p-5 sm:p-6">
          <h2 className="font-bold text-[#25243A]">
            Priority Breakdown
          </h2>
          <p className="text-xs text-[#9291A5] mt-1">
            Tasks grouped by priority
          </p>

          <div className="space-y-7 mt-8">
            {priorities.map((priority) => {
              const percentage = total
                ? Math.round((priority.value / total) * 100)
                : 0;

              return (
                <div key={priority.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold text-[#25243A]">
                      {priority.name} Priority
                    </span>
                    <span className="text-sm text-[#9291A5]">
                      {priority.value} tasks ({percentage}%)
                    </span>
                  </div>

                  <div className="h-2.5 bg-[#F1EDFA] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: priority.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Project Performance */}
      <div className="bg-white border border-[#EEEEF5] rounded-2xl p-5 sm:p-6">
        <h2 className="font-bold text-[#25243A]">
          Project Performance
        </h2>
        <p className="text-xs text-[#9291A5] mt-1">
          Completion overview by project
        </p>

        <div className="space-y-7 mt-7">
          {projects.map((project) => (
            <div key={project.name}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <span className="text-sm font-semibold text-[#25243A]">
                  {project.name}
                </span>

                <span className="text-xs text-[#9291A5]">
                  {project.completed}/{project.total} completed · {project.progress}%
                </span>
              </div>

              <div className="w-full h-2.5 bg-[#F1EDFA] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#A855F7] transition-all duration-500"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Analytics;
