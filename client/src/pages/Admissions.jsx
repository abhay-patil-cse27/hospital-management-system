import { useEffect, useState } from 'react';
import { admissionService, patientService, doctorService } from '../services/api.service';
import { BedDouble, Plus, X, LogOut, AlertCircle } from 'lucide-react';

const Admissions = () => {
  const [admissions, setAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    patient_id: '',
    doctor_id: '',
    room_id: '',
    diagnosis: '',
    admission_date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchAdmissions();
    fetchPatients();
    fetchDoctors();
  }, []);

  const fetchAdmissions = async () => {
    try {
      const response = await admissionService.getAll();
      setAdmissions(response.data.data);
    } catch (err) {
      console.error('Failed to fetch admissions', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPatients = async () => {
    try {
      const response = await patientService.getAll();
      setPatients(response.data.data);
    } catch (err) {
      console.error('Failed to fetch patients', err);
    }
  };

  const fetchDoctors = async () => {
    try {
      const response = await doctorService.getAll();
      setDoctors(response.data.data);
    } catch (err) {
      console.error('Failed to fetch doctors', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await admissionService.create(formData);
      setShowModal(false);
      setFormData({
        patient_id: '',
        doctor_id: '',
        room_id: '',
        diagnosis: '',
        admission_date: new Date().toISOString().split('T')[0]
      });
      fetchAdmissions();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create admission');
    }
  };

  const handleDischarge = async (admissionId) => {
    if (!window.confirm('Are you sure you want to discharge this patient?')) return;
    try {
      await admissionService.update(admissionId, {
        discharge_date: new Date().toISOString().split('T')[0],
        status: 'Discharged'
      });
      fetchAdmissions();
    } catch (err) {
      alert('Failed to discharge patient');
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{ borderColor: 'var(--color-primary)' }}></div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center animate-slideInRight">
        <h2 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
          Admissions ({admissions.length})
        </h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 text-white rounded-lg shadow-md hover-lift"
          style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-accent))` }}
        >
          <Plus size={20} />
          Add Admission
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden animate-slideUp">
        <table className="w-full">
          <thead style={{ backgroundColor: 'var(--color-bg)' }}>
            <tr>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>ID</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Patient</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Doctor</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Room</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Admission Date</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Status</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {admissions.map((adm, index) => (
              <tr 
                key={adm.admission_id} 
                className={`border-t animate-slideUp stagger-${Math.min(index + 1, 6)}`}
                style={{ 
                  borderColor: 'var(--color-border)',
                  transition: 'background-color 200ms ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-bg)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td className="py-3 px-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>{adm.admission_id}</td>
                <td className="py-3 px-4 text-sm font-medium" style={{ color: 'var(--color-text)' }}>{adm.patient_name}</td>
                <td className="py-3 px-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>{adm.doctor_name}</td>
                <td className="py-3 px-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>{adm.room_number} ({adm.room_type})</td>
                <td className="py-3 px-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>{new Date(adm.admission_date).toLocaleDateString()}</td>
                <td className="py-3 px-4">
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-semibold inline-block"
                    style={{
                      backgroundColor: adm.status === 'Admitted' ? 'var(--color-accent-light)' :
                                     adm.status === 'Discharged' ? '#F1F5F9' :
                                     'var(--color-primary-light)',
                      color: adm.status === 'Admitted' ? 'var(--color-accent)' :
                             adm.status === 'Discharged' ? 'var(--color-text-muted)' :
                             'var(--color-primary)',
                      transition: 'transform 200ms ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    {adm.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  {adm.status === 'Admitted' && (
                    <button
                      onClick={() => handleDischarge(adm.admission_id)}
                      className="flex items-center gap-1 px-3 py-1 text-white rounded-lg text-sm"
                      style={{ 
                        backgroundColor: '#F97316',
                        transition: 'all 200ms ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#EA580C';
                        e.currentTarget.style.transform = 'translateY(-1px)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(249, 115, 22, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#F97316';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <LogOut size={14} />
                      Discharge
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Admission Modal */}
      {showModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center z-50 p-4 animate-fadeIn"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
          onClick={() => setShowModal(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>Add New Admission</h3>
              <button 
                onClick={() => setShowModal(false)} 
                className="transition-colors"
                style={{ color: 'var(--color-text-muted)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-text)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
              >
                <X size={24} />
              </button>
            </div>

            {error && (
              <div 
                className="mb-4 p-3 border rounded-lg flex items-center gap-2 text-sm animate-slideUp"
                style={{ 
                  backgroundColor: 'var(--color-danger-light)', 
                  borderColor: 'var(--color-danger)',
                  color: 'var(--color-danger)'
                }}
              >
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="animate-slideUp stagger-1">
                <label className="block text-sm font-bold mb-2" style={{ color: 'var(--color-text)' }}>Patient</label>
                <select
                  value={formData.patient_id}
                  onChange={(e) => setFormData({ ...formData, patient_id: e.target.value })}
                  className="w-full px-4 py-3 border-2 rounded-xl"
                  style={{ borderColor: 'var(--color-border)' }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-primary)';
                    e.target.style.boxShadow = '0 0 0 4px rgba(11, 110, 153, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--color-border)';
                    e.target.style.boxShadow = 'none';
                  }}
                  required
                >
                  <option value="">Select Patient</option>
                  {patients.map(p => (
                    <option key={p.patient_id} value={p.patient_id}>
                      {p.first_name} {p.last_name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="animate-slideUp stagger-2">
                <label className="block text-sm font-bold mb-2" style={{ color: 'var(--color-text)' }}>Doctor</label>
                <select
                  value={formData.doctor_id}
                  onChange={(e) => setFormData({ ...formData, doctor_id: e.target.value })}
                  className="w-full px-4 py-3 border-2 rounded-xl"
                  style={{ borderColor: 'var(--color-border)' }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-primary)';
                    e.target.style.boxShadow = '0 0 0 4px rgba(11, 110, 153, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--color-border)';
                    e.target.style.boxShadow = 'none';
                  }}
                  required
                >
                  <option value="">Select Doctor</option>
                  {doctors.map(d => (
                    <option key={d.doctor_id} value={d.doctor_id}>
                      Dr. {d.first_name} {d.last_name} - {d.specialization}
                    </option>
                  ))}
                </select>
              </div>

              <div className="animate-slideUp stagger-3">
                <label className="block text-sm font-bold mb-2" style={{ color: 'var(--color-text)' }}>Room ID</label>
                <input
                  type="number"
                  value={formData.room_id}
                  onChange={(e) => setFormData({ ...formData, room_id: e.target.value })}
                  className="w-full px-4 py-3 border-2 rounded-xl"
                  style={{ borderColor: 'var(--color-border)' }}
                  placeholder="Enter room ID"
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-primary)';
                    e.target.style.boxShadow = '0 0 0 4px rgba(11, 110, 153, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--color-border)';
                    e.target.style.boxShadow = 'none';
                  }}
                  required
                />
              </div>

              <div className="animate-slideUp stagger-4">
                <label className="block text-sm font-bold mb-2" style={{ color: 'var(--color-text)' }}>Diagnosis</label>
                <textarea
                  value={formData.diagnosis}
                  onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                  className="w-full px-4 py-3 border-2 rounded-xl"
                  style={{ borderColor: 'var(--color-border)' }}
                  placeholder="Enter diagnosis"
                  rows="3"
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-primary)';
                    e.target.style.boxShadow = '0 0 0 4px rgba(11, 110, 153, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--color-border)';
                    e.target.style.boxShadow = 'none';
                  }}
                  required
                />
              </div>

              <div className="animate-slideUp stagger-5">
                <label className="block text-sm font-bold mb-2" style={{ color: 'var(--color-text)' }}>Admission Date</label>
                <input
                  type="date"
                  value={formData.admission_date}
                  onChange={(e) => setFormData({ ...formData, admission_date: e.target.value })}
                  className="w-full px-4 py-3 border-2 rounded-xl"
                  style={{ borderColor: 'var(--color-border)' }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-primary)';
                    e.target.style.boxShadow = '0 0 0 4px rgba(11, 110, 153, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--color-border)';
                    e.target.style.boxShadow = 'none';
                  }}
                  required
                />
              </div>

              <div className="flex gap-3 pt-4 animate-slideUp stagger-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 border-2 rounded-xl font-bold"
                  style={{ 
                    borderColor: 'var(--color-border)', 
                    color: 'var(--color-text)',
                    transition: 'all 200ms ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-bg)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 text-white rounded-xl font-bold hover-lift"
                  style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-accent))` }}
                >
                  Add Admission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admissions;
