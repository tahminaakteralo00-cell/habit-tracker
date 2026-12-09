import Navbar from "../Components/Navbar";

const DashboardLayout = ({ children, className = "" }) => (
  <div className={`min-h-screen overflow-x-hidden bg-sky-50 text-slate-900 transition-colors duration-300 dark:bg-[#071426] dark:text-white ${className}`}>
    <Navbar />
    {children}
  </div>
);

export default DashboardLayout;
