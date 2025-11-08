import { useEffect, useState } from 'react';
import { dashboardService } from '../services/api.service';
import { Users, UserCog, Calendar, BedDouble, DollarSign, AlertCircle, Activity } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await dashboardService.getStats();
      setStats(response.data.data);
    } catch (err) {
      setError('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-danger-light border border-danger text-danger px-4 py-3 rounded-lg flex items-center gap-2">
        <AlertCircle size={20} />
        <span>{error}</span>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Patients', value: stats?.totalPatients || 0, icon: Users, color: 'bg-blue-500', lightColor: 'bg-blue-50', textColor: 'text-blue-600' },
    { label: 'Total Doctors', value: stats?.totalDoctors || 0, icon: UserCog, color: 'bg-accent', lightColor: 'bg-accent-light', textColor: 'text-accent' },
    { label: 'Today\'s Appointments', value: stats?.todaysAppointments || 0, icon: Calendar, color: 'bg-purple-500', lightColor: 'bg-purple-50', textColor: 'text-purple-600' },
    { label: 'Current Admissions', value: stats?.currentAdmissions || 0, icon: BedDouble, color: 'bg-orange-500', lightColor: 'bg-orange-50', textColor: 'text-orange-600' },
    { label: 'Available Rooms', value: stats?.availableRooms || 0, icon: Activity, color: 'bg-teal-500', lightColor: 'bg-teal-50', textColor: 'text-teal-600' },
    { label: 'Pending Bills', value: `$${stats?.pendingBillsTotal?.toFixed(2) || 0}`, icon: DollarSign, color: 'bg-primary', lightColor: 'bg-primary-light', textColor: 'text-primary' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div 
              key={index} 
              className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover-lift animate-slideUp stagger-${index + 1}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-gray-600 text-sm font-medium mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.lightColor} p-4 rounded-xl transition-transform hover:scale-110`}>
                  <Icon className={stat.textColor} size={24} strokeWidth={2} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Appointments */}
      <div className="bg-card rounded-xl shadow-sm border border-border p-6">
        <h3 className="text-lg font-bold text-text mb-4">Recent Appointments</h3>
        {stats?.recentAppointments && stats.recentAppointments.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="text-left py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Patient</th>
                  <th scope="col" className="text-left py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Doctor</th>
                  <th scope="col" className="text-left py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Date</th>
                  <th scope="col" className="text-left py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Time</th>
                  <th scope="col" className="text-left py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentAppointments.map((apt, index) => (
                  <tr 
                    key={apt.appointment_id} 
                    className="border-b border-gray-200 hover:bg-blue-50/50 transition-all duration-200 animate-slideInRight"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="py-4 px-4 text-sm text-gray-900 font-medium">{apt.patient_name}</td>
                    <td className="py-4 px-4 text-sm text-gray-700">{apt.doctor_name}</td>
                    <td className="py-4 px-4 text-sm text-gray-600">{new Date(apt.appointment_date).toLocaleDateString()}</td>
                    <td className="py-4 px-4 text-sm text-gray-600 font-mono">{apt.appointment_time}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:scale-105 ${
                        apt.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' :
                        apt.status === 'Completed' ? 'bg-green-100 text-green-700' :
                        apt.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-text-muted text-center py-8">No recent appointments</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
