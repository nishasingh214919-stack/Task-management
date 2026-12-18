
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    name: "Website Redesign",
    completed: 15,
    total: 20,
    color: "#A855F7",
  },
  {
    name: "Mobile App",
    completed: 11,
    total: 20,
    color: "#9333EA",
  },
  {
    name: "Marketing Campaign",
    completed: 18,
    total: 20,
    color: "#C084FC",
  },
];

const ProjectProgress = () => {
  return (
    <div className="bg-white rounded-2xl border border-[#EEEEF5] p-5 sm:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-[#25243A]">
            Project Progress
          </h2>
          <p className="text-sm text-[#9291A5] mt-1">
            Track your project status
          </p>
        </div>

        <button className="p-2 rounded-lg bg-[#F5EEFF] text-[#A855F7] hover:bg-[#EDE9FF] transition">
          <ArrowUpRight size={18} />
        </button>
      </div>

      <div className="space-y-7">
        {projects.map((project) => {
          const percentage = Math.round(
            (project.completed / project.total) * 100
          );

          return (
            <div key={project.name}>
              <div className="flex justify-between items-center gap-3 mb-2">
                <p className="text-sm font-semibold text-[#25243A]">
                  {project.name}
                </p>

                <span className="text-sm font-semibold text-[#A855F7]">
                  {percentage}%
                </span>
              </div>

              <div className="w-full h-2.5 bg-[#F1EDFA] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: project.color,
                  }}
                />
              </div>

              <p className="text-xs text-[#9291A5] mt-2">
                {project.completed} of {project.total} tasks completed
              </p>
            </div>
          );
        })}
      </div>

      <button className="w-full mt-7 py-3 rounded-xl bg-[#F5EEFF] text-[#A855F7] text-sm font-semibold hover:bg-[#EDE9FF] transition">
        View All Projects
      </button>
    </div>
  );
};

export default ProjectProgress;
