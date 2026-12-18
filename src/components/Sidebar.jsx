
import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  BarChart3,
  Settings,
  HelpCircle,
  Zap,
  X,
    Columns3,

} from "lucide-react";

const Sidebar = ({
  isOpen = false,
  onClose = () => {},
  activePage = "Dashboard",
  onNavigate = () => {},
}) => {
 const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "My Tasks", icon: CheckSquare },
  { name: "Kanban Board", icon: Columns3 },
  { name: "Projects", icon: FolderKanban },
  { name: "Analytics", icon: BarChart3 },
];

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 h-screen bg-white border-r border-[#EEEEF5] flex flex-col px-5 py-6 overflow-y-auto transition-transform duration-300 lg:sticky lg:top-0 lg:translate-x-0 lg:shrink-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#A855F7] flex items-center justify-center">
              <Zap size={23} className="text-white" />
            </div>

            <span className="text-xl font-bold text-[#25243A]">
              TaskFlow
            </span>
          </div>

          <button
            onClick={onClose}
            className="lg:hidden text-[#9291A5]"
          >
            <X size={22} />
          </button>
        </div>

        <p className="text-xs font-semibold text-[#9291A5] uppercase tracking-wider mb-4">
          Workspace
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.name;

            return (
              <button
                key={item.name}
                onClick={() => onNavigate(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#EDE9FF] text-[#A855F7]"
                    : "text-[#77768C] hover:bg-[#EDE9FF] hover:text-[#A855F7]"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* <div className="mt-10">
          <p className="text-xs font-semibold text-[#9291A5] uppercase tracking-wider mb-4">
            Preferences
          </p>

          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-[#77768C] hover:bg-[#EDE9FF] hover:text-[#A855F7]">
            <Settings size={19} />
            Settings
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-[#77768C] hover:bg-[#EDE9FF] hover:text-[#A855F7]">
            <HelpCircle size={19} />
            Help Center
          </button>
        </div> */}

        <div className="mt-auto pt-8">
          <div className="bg-[#F5EEFF] rounded-2xl p-4">
            <div className="w-9 h-9 rounded-xl bg-[#EDE9FF] flex items-center justify-center mb-3">
              <Zap size={19} className="text-[#A855F7]" />
            </div>

            <h3 className="text-sm font-bold text-[#25243A]">
              Stay Organized!
            </h3>

            <p className="text-xs text-[#77768C] mt-1 leading-relaxed">
              Keep your tasks organized and track your progress.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
