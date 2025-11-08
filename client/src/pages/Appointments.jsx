import { useEffect, useState } from 'react';
import { appointmentService, patientService, doctorService } from '../services/api.service';
import { Plus, X, Calendar } from 'lucide-react';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    patient_id: '', doctor_id: '', appointment_date: '', appointment_time: '', reason_for_visit: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [aptsRes, patientsRes, doctorsRes] = await Promise.all([
        appointmentService.getAll(),
        patientService.getAll(1, 100),
        doctorService.getAll()
      ]);
      setAppointments(aptsRes.data.data);
      setPatients(patientsRes.data.data);
      setDoctors(doctorsRes.data.data);
    } catch (err) {
      console.error('Failed to fetch data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await appointmentService.book(formData);
      setShowModal(false);
      resetForm();
      fetchData();
    } catch (err) {
      alert('Booking failed: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleCancel = async (id) => {
    if (!confirm('Cancel this appointment?')) return;
    try {
      await appointmentService.cancel(id);
      fetchData();
    } catch (err) {
      alert('Cancel failed: ' + (err.response?.data?.error || err.message));
    }
  };

  const resetForm = () => {
    setFormData({ patient_id: '', doctor_id: '', appointment_date: '', appointment_time: '', reason_for_visit: '' });
  };

  if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Appointments</h2>
          <p className="text-gray-500 mt-1">{appointments.length} total appointments</p>
        </div>
        <button 
          onClick={() => { setShowModal(true); resetForm(); }} 
          className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:from-green-700 hover:to-blue-700 flex items-center gap-2 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          <Calendar size={20} /> Book Appointment
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
            <tr>
              <th className="text-left py-4 px-4 text-xs font-bold text-gray-600 uppercase tracking-wider">ID</th>
              <th className="text-left py-4 px-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Patient</th>
              <th className="text-left py-4 px-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Doctor</th>
              <th className="text-left py-4 px-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Date</th>
              <th className="text-left py-4 px-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Time</th>
              <th className="text-left py-4 px-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Status</th>
              <th className="text-left py-4 px-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((apt, idx) => (
              <tr key={apt.appointment_id} className="border-t border-gray-100 hover:bg-green-50/30 transition-colors duration-200 animate-slideUp" style={{ animationDelay: `${idx * 50}ms` }}>
                <td className="py-4 px-4 text-sm font-semibold text-gray-700">{apt.appointment_id}</td>
                <td className="py-4 px-4 text-sm font-bold text-gray-800">{apt.patient_name}</td>
                <td className="py-4 px-4 text-sm text-gray-700">{apt.doctor_name}</td>
                <td className="py-4 px-4 text-sm text-gray-600">{new Date(apt.appointment_date).toLocaleDateString()}</td>
                <td className="py-4 px-4 text-sm text-gray-600 font-mono font-bold">{apt.appointment_time}</td>
                <td className="py-4 px-4">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                    apt.status === 'Scheduled' ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' :
                    apt.status === 'Completed' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white' :
                    apt.status === 'Cancelled' ? 'bg-gradient-to-r from-red-500 to-red-600 text-white' :
                    'bg-gray-200 text-gray-700'
                  }`}>
                    {apt.status}
                  </span>
                </td>
                <td className="py-4 px-4 text-sm">
                  {apt.status === 'Scheduled' && (
                    <button 
                      onClick={() => handleCancel(apt.appointment_id)} 
                      className="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-sm font-bold transition-all hover:scale-105"
                    >
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-xl font-bold">Book Appointment</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient *</label>
                <select required value={formData.patient_id} onChange={(e) => setFormData({...formData, patient_id: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="">Select Patient</option>
                  {patients.map(p => <option key={p.patient_id} value={p.patient_id}>{p.first_name} {p.last_name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Doctor *</label>
                <select required value={formData.doctor_id} onChange={(e) => setFormData({...formData, doctor_id: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option value="">Select Doctor</option>
                  {doctors.map(d => <option key={d.doctor_id} value={d.doctor_id}>Dr. {d.first_name} {d.last_name} - {d.specialization}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                <input type="date" required value={formData.appointment_date} onChange={(e) => setFormData({...formData, appointment_date: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                <input type="time" required value={formData.appointment_time} onChange={(e) => setFormData({...formData, appointment_time: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Visit</label>
                <textarea value={formData.reason_for_visit} onChange={(e) => setFormData({...formData, reason_for_visit: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" rows="3"></textarea>
              </div>
              <div className="flex gap-3 justify-end pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Book</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
