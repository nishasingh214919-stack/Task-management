
import { useState } from "react";
import {
  FolderKanban,
  CheckCircle2,
  ListTodo,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

const emptyForm = {
  name: "",
  description: "",
  color: "#A855F7",
};

const Projects = ({
  tasks = [],
  projects = [],
  onAddProject,
  onUpdateProject,
  onDeleteProject,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const openAddModal = () => {
    setEditingProject(null);
    setFormData(emptyForm);
    setIsModalOpen(true);
  };

  const openEditModal = (project) => {
    setEditingProject(project);
    setFormData({
      name: project.name,
      description: project.description,
      color: project.color,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.name.trim();

    if (!name) return;

    const duplicate = projects.some(
      (project) =>
        project.name.toLowerCase() === name.toLowerCase() &&
        project.id !== editingProject?.id
    );

    if (duplicate) {
      alert("A project with this name already exists.");
      return;
    }

    if (editingProject) {
      onUpdateProject({
        ...formData,
        name,
        id: editingProject.id,
      });
    } else {
      onAddProject({
        ...formData,
        name,
      });
    }

    setIsModalOpen(false);
    setEditingProject(null);
    setFormData(emptyForm);
  };

  const handleDelete = (project) => {
    const linkedTasks = tasks.filter(
      (task) => task.project === project.name
    );

    if (linkedTasks.length > 0) {
      alert(
        "This project has tasks assigned. Reassign or delete those tasks before deleting the project."
      );
      return;
    }

    if (window.confirm(`Delete "${project.name}" project?`)) {
      onDeleteProject(project.id);
    }
  };

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const fieldClass =
    "w-full mt-2 px-4 py-3 rounded-xl border border-[#EEEEF5] text-sm text-[#25243A] outline-none focus:border-[#A855F7] focus:ring-2 focus:ring-purple-100";

  return (
    <div className="mt-8 space-y-7">

      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#25243A]">
            Projects
          </h1>
          <p className="text-sm text-[#9291A5] mt-1">
            Create and manage all your projects.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#A855F7] text-white text-sm font-semibold hover:bg-purple-700 transition"
        >
          <Plus size={18} />
          Add Project
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white border border-[#EEEEF5] rounded-2xl p-5">
          <FolderKanban className="text-[#A855F7]" size={24} />
          <p className="text-sm text-[#9291A5] mt-4">Total Projects</p>
          <h2 className="text-2xl font-bold text-[#25243A] mt-1">
            {projects.length}
          </h2>
        </div>

        <div className="bg-white border border-[#EEEEF5] rounded-2xl p-5">
          <ListTodo className="text-[#9333EA]" size={24} />
          <p className="text-sm text-[#9291A5] mt-4">Total Tasks</p>
          <h2 className="text-2xl font-bold text-[#25243A] mt-1">
            {totalTasks}
          </h2>
        </div>

        <div className="bg-white border border-[#EEEEF5] rounded-2xl p-5">
          <CheckCircle2 className="text-[#7C3AED]" size={24} />
          <p className="text-sm text-[#9291A5] mt-4">Completed Tasks</p>
          <h2 className="text-2xl font-bold text-[#25243A] mt-1">
            {completedTasks}
          </h2>
        </div>

      </div>

      {/* Project Cards */}
      <div>
        <h2 className="text-lg font-bold text-[#25243A] mb-4">
          All Projects
        </h2>

        {projects.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#EEEEF5] py-14 text-center">
            <FolderKanban size={35} className="mx-auto text-[#C4B5FD]" />
            <p className="font-semibold text-[#25243A] mt-3">
              No projects yet
            </p>
            <p className="text-sm text-[#9291A5] mt-1">
              Create your first project to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {projects.map((project) => {
              const projectTasks = tasks.filter(
                (task) => task.project === project.name
              );

              const completed = projectTasks.filter(
                (task) => task.status === "Completed"
              ).length;

              const progress = projectTasks.length
                ? Math.round(
                    (completed / projectTasks.length) * 100
                  )
                : 0;

              return (
                <div
                  key={project.id}
                  className="bg-white border border-[#EEEEF5] rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex justify-between items-start">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: `${project.color}20`,
                      }}
                    >
                      <FolderKanban
                        size={23}
                        style={{ color: project.color }}
                      />
                    </div>

                    <div className="flex gap-1">
                      <button
                        onClick={() => openEditModal(project)}
                        className="p-2 rounded-lg text-[#A855F7] hover:bg-[#EDE9FF]"
                        title="Edit project"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(project)}
                        className="p-2 rounded-lg text-[#DB2777] hover:bg-[#FCE7F3]"
                        title="Delete project"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#25243A] mt-5">
                    {project.name}
                  </h3>

                  <p className="text-sm text-[#9291A5] mt-2 min-h-[40px]">
                    {project.description}
                  </p>

                  <div className="flex justify-between items-center mt-6 mb-2">
                    <span className="text-xs text-[#9291A5]">
                      Project Progress
                    </span>
                    <span className="text-sm font-bold text-[#A855F7]">
                      {progress}%
                    </span>
                  </div>

                  <div className="w-full h-2.5 bg-[#F1EDFA] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${progress}%`,
                        backgroundColor: project.color,
                      }}
                    />
                  </div>

                  <div className="flex justify-between mt-5 pt-4 border-t border-[#EEEEF5]">
                    <div>
                      <p className="text-xs text-[#9291A5]">Total Tasks</p>
                      <p className="text-lg font-bold text-[#25243A] mt-1">
                        {projectTasks.length}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#9291A5]">Completed</p>
                      <p className="text-lg font-bold text-[#A855F7] mt-1">
                        {completed}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl p-5 sm:p-7">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-[#25243A]">
                  {editingProject ? "Edit Project" : "Create Project"}
                </h2>
                <p className="text-sm text-[#9291A5] mt-1">
                  Add your project details below.
                </p>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="text-[#9291A5] hover:text-[#A855F7]"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-[#25243A]">
                  Project Name *
                </label>
                <input
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  placeholder="Enter project name"
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-[#25243A]">
                  Description
                </label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                  placeholder="Describe your project"
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-[#25243A]">
                  Project Color
                </label>
                <input
                  type="color"
                  value={formData.color}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      color: e.target.value,
                    })
                  }
                  className="w-full h-12 mt-2 rounded-xl border border-[#EEEEF5] p-1 cursor-pointer"
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-3 rounded-xl border border-[#EEEEF5] text-sm font-semibold text-[#77768C]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-[#A855F7] text-white text-sm font-semibold hover:bg-purple-700"
                >
                  {editingProject ? "Save Changes" : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
