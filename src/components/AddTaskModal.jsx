
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyForm = {
  title: "",
  description: "",
  project: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
};

const AddTaskModal = ({
  isOpen,
  onClose,
  onAddTask,
  initialTask,
  onUpdateTask,
  projects = [],
}) => {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (!isOpen) return;

    if (initialTask) {
      setFormData({ ...emptyForm, ...initialTask });
    } else {
      setFormData({
        ...emptyForm,
        project: projects[0]?.name || "",
      });
    }
  }, [isOpen, initialTask, projects]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) return;

    if (!formData.project) {
      alert("Please create a project before adding a task.");
      return;
    }

    if (initialTask) {
      onUpdateTask({
        ...formData,
        title: formData.title.trim(),
        id: initialTask.id,
      });
    } else {
      onAddTask({
        ...formData,
        title: formData.title.trim(),
        id: Date.now(),
      });
    }

    setFormData(emptyForm);
    onClose();
  };

  const fieldClass =
    "w-full mt-2 px-4 py-3 rounded-xl border border-[#EEEEF5] text-sm text-[#25243A] outline-none focus:border-[#A855F7] focus:ring-2 focus:ring-purple-100";

  return (
    <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl p-5 sm:p-7">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#25243A]">
              {initialTask ? "Edit Task" : "Create New Task"}
            </h2>
            <p className="text-sm text-[#9291A5] mt-1">
              Add details for your task.
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-[#9291A5] hover:text-[#A855F7]"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="text-sm font-semibold text-[#25243A]">
              Task Title *
            </label>
            <input
              required
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title"
              className={fieldClass}
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-[#25243A]">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description"
              rows="3"
              className={fieldClass}
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-[#25243A]">
              Project *
            </label>

            <select
              required
              name="project"
              value={formData.project}
              onChange={handleChange}
              className={fieldClass}
            >
              {projects.length === 0 && (
                <option value="">No projects available</option>
              )}

              {projects.map((project) => (
                <option key={project.id} value={project.name}>
                  {project.name}
                </option>
              ))}
            </select>

            {projects.length === 0 && (
              <p className="text-xs text-[#DB2777] mt-2">
                Please create a project first.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-[#25243A]">
                Priority
              </label>

              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className={fieldClass}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-[#25243A]">
                Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={fieldClass}
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-[#25243A]">
              Due Date
            </label>

            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className={fieldClass}
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl border border-[#EEEEF5] text-[#77768C] text-sm font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={projects.length === 0}
              className="px-5 py-3 rounded-xl bg-[#A855F7] text-white text-sm font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {initialTask ? "Save Changes" : "Create Task"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddTaskModal;
