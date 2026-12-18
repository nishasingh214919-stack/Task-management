
import {
  Search,
  Bell,
  ChevronDown,
  CalendarDays,
} from "lucide-react";

const Header = ({ onCreateTask }) => {
  return (
    <header className="w-full">

      {/* Top Header */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">

        {/* Welcome */}
        <div className="min-w-0">
       

          <h1 className="text-xl sm:text-2xl font-bold text-[#25243A]">
            Good Evening, 
          </h1>

          <p className="text-sm text-[#9291A5] mt-2">
            Here's what's happening with your projects today.
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3 w-full xl:w-auto">

          {/* Search */}
          <div className="relative flex-1 xl:w-64 xl:flex-none">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#AAA9B9]"
            />

            <input
              type="text"
              placeholder="Search anything..."
              className="w-full bg-white border border-[#EEEEF5] rounded-xl py-3 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-purple-200 focus:border-[#a855f7]"
            />
          </div>

          {/* Notification */}
          <button className="relative w-11 h-11 shrink-0 bg-white border border-[#EEEEF5] rounded-xl flex items-center justify-center hover:bg-[#EDE9FF] transition">
            <Bell size={19} className="text-[#77768C]" />

            <span className="absolute top-2 right-2 w-2 h-2 bg-[#a855f7] rounded-full"></span>
          </button>

          {/* Profile */}
          <button className="flex items-center gap-2 bg-white border border-[#EEEEF5] rounded-xl p-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#EDE9FF] text-[#a855f7] flex items-center justify-center font-bold text-sm">
              NS
            </div>

            <ChevronDown
              size={16}
              className="text-[#9291A5] hidden sm:block"
            />
          </button>

        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 mt-7 sm:mt-8">

        <div className="flex items-center gap-2 text-sm text-[#9291A5]">
          <CalendarDays size={17} className="text-[#a855f7]" />
          <span>Project Overview</span>
        </div>

      <button
  onClick={onCreateTask}
  className="bg-[#a855f7] hover:bg-purple-700 text-white px-4 sm:px-5 py-3 rounded-xl text-sm font-semibold shadow-md shadow-purple-200 transition"
>
   Create New Task
</button>

      </div>
    </header>
  );
};

export default Header;
