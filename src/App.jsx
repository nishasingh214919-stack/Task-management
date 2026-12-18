
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import MyTasks from "./pages/MyTasks";
import Projects from "./pages/Projects";
import Analytics from "./pages/Analytics";
import KanbanBoard from "./pages/KanbanBoard";
import AddTaskModal from "./components/AddTaskModal";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");
  const [editingTask, setEditingTask] = useState(null);

  // Tasks State
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("taskflow_tasks");
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch {
      return [];
    }
  });

  // Projects State
  const [projects, setProjects] = useState(() => {
    try {
      const savedProjects = localStorage.getItem("taskflow_projects");

      return savedProjects
        ? JSON.parse(savedProjects)
        : [
            {
              id: 1,
              name: "Website Redesign",
              description: "Design and improve website experience.",
              color: "#A855F7",
            },
            {
              id: 2,
              name: "Mobile App",
              description: "Build a modern mobile application.",
              color: "#9333EA",
            },
            {
              id: 3,
              name: "Marketing Campaign",
              description: "Manage marketing activities.",
              color: "#C084FC",
            },
          ];
    } catch {
      return [];
    }
  });

  // Save Tasks
  useEffect(() => {
    localStorage.setItem("taskflow_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Save Projects
  useEffect(() => {
    localStorage.setItem(
      "taskflow_projects",
      JSON.stringify(projects)
    );
  }, [projects]);

  // Add Task
  const handleAddTask = (newTask) => {
    setTasks((prev) => [...prev, newTask]);
  };

  // Delete Task
  const handleDeleteTask = (taskId) => {
    setTasks((prev) =>
      prev.filter((task) => task.id !== taskId)
    );
  };

  // Edit Task
  const handleEditTask = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  // Update Task
  const handleUpdateTask = (updatedTask) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );

    setEditingTask(null);
  };

  // Change Task Status
  const handleStatusChange = (taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    );
  };

  // Add Project
  const handleAddProject = (project) => {
    setProjects((prev) => [
      ...prev,
      { ...project, id: Date.now() },
    ]);
  };

  // Update Project
  const handleUpdateProject = (updatedProject) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === updatedProject.id
          ? updatedProject
          : project
      )
    );

    // Update project name in existing tasks
    setTasks((prev) =>
      prev.map((task) =>
        task.project === projects.find(
          (project) => project.id === updatedProject.id
        )?.name
          ? { ...task, project: updatedProject.name }
          : task
      )
    );
  };

  // Delete Project
  const handleDeleteProject = (projectId) => {
    setProjects((prev) =>
      prev.filter((project) => project.id !== projectId)
    );
  };

  // Navigation
  const handleNavigate = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  // Open Create Task Modal
  const openCreateTask = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F7FC] flex">

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">

        {/* Mobile Header */}
        <div className="flex items-center gap-3 mb-5 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg bg-white border border-[#EEEEF5] text-[#A855F7]"
          >
            <Menu size={22} />
          </button>

          <span className="font-bold text-[#25243A]">
            TaskFlow
          </span>
        </div>

        {/* Header */}
        <Header onCreateTask={openCreateTask} />

        {/* Dashboard */}
        {activePage === "Dashboard" && (
          <Dashboard
            tasks={tasks}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
          />
        )}

        {/* My Tasks */}
        {activePage === "My Tasks" && (
          <MyTasks
            tasks={tasks}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
          />
        )}

        {/* Projects */}
        {activePage === "Projects" && (
          <Projects
            tasks={tasks}
            projects={projects}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
          />
        )}

        {/* Analytics */}
        {activePage === "Analytics" && (
          <Analytics tasks={tasks} />
        )}

        {/* Kanban Board */}
        {activePage === "Kanban Board" && (
          <KanbanBoard
            tasks={tasks}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            onStatusChange={handleStatusChange}
          />
        )}

      </main>

      {/* Add / Edit Task Modal */}
    <AddTaskModal
  isOpen={modalOpen}
  onClose={() => {
    setModalOpen(false);
    setEditingTask(null);
  }}
  onAddTask={handleAddTask}
  initialTask={editingTask}
  onUpdateTask={handleUpdateTask}
  projects={projects}
/>

    </div>
  );
}

export default App;
