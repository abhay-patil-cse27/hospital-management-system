import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, Users, UserCog, Calendar, 
  Building2, BedDouble, DollarSign, LogOut, ChevronLeft, ChevronRight
} from 'lucide-react';
import { useState } from 'react';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/departments', icon: Building2, label: 'Departments' },
    { path: '/doctors', icon: UserCog, label: 'Doctors' },
    { path: '/patients', icon: Users, label: 'Patients' },
    { path: '/appointments', icon: Calendar, label: 'Appointments' },
    { path: '/admissions', icon: BedDouble, label: 'Admissions' },
    { path: '/billing', icon: DollarSign, label: 'Billing' },
  ];

  return (
    <div className="flex h-screen bg-bg overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${sidebarOpen ? 'w-72' : 'w-20'} bg-gradient-to-b from-[#0B6E99] to-[#095A7D] text-white transition-all duration-300 flex flex-col shadow-2xl`}
        aria-label="Main navigation"
      >
        {/* Sidebar Header */}
        <div className="h-20 flex items-center justify-between px-5 border-b border-white/10">
          {sidebarOpen && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <span className="text-xl font-bold">H</span>
              </div>
              <div>
                <h1 className="text-base font-bold">Hospital MS</h1>
                <p className="text-xs text-white/70">Management System</p>
              </div>
            </div>
          )}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)} 
            className="p-2.5 hover:bg-white/10 rounded-lg transition-all"
            aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            aria-expanded={sidebarOpen}
          >
            {sidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto" aria-label="Primary">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all group relative ${
                  isActive 
                    ? 'bg-white text-[#0B6E99] shadow-lg' 
                    : 'hover:bg-white/10 text-white/90 hover:text-white'
                }`}
                aria-current={isActive ? 'page' : undefined}
                title={!sidebarOpen ? item.label : undefined}
              >
                {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"></div>}
                <Icon size={22} className="flex-shrink-0" strokeWidth={2} />
                {sidebarOpen && <span className="font-semibold text-sm">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 px-4 py-3.5 w-full rounded-xl hover:bg-red-500/20 text-white/90 hover:text-white transition-all group"
            title={!sidebarOpen ? 'Logout' : undefined}
          >
            <LogOut size={22} className="flex-shrink-0" strokeWidth={2} />
            {sidebarOpen && <span className="font-semibold text-sm">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white shadow-sm border-b border-gray-200 px-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {menuItems.find(item => item.path === location.pathname)?.label || 'Dashboard'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">Welcome back, <span className="font-medium text-gray-700">{user?.username}</span></p>
          </div>
          <div className="flex items-center gap-5">
            <div className="text-right hidden md:block">
              <p className="text-sm font-semibold text-gray-900">{user?.username}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-[#0B6E99] to-[#00A67E] text-white rounded-xl flex items-center justify-center font-bold text-base shadow-lg ring-4 ring-blue-50">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
