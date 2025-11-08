import { useEffect, useState } from 'react';
import { billingService } from '../services/api.service';
import { DollarSign, CheckCircle } from 'lucide-react';

const Billing = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      const response = await billingService.getAll();
      setBills(response.data.data);
    } catch (err) {
      console.error('Failed to fetch bills', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsPaid = async (billId) => {
    if (!window.confirm('Mark this bill as paid?')) return;
    try {
      await billingService.update(billId, { payment_status: 'Paid' });
      fetchBills();
    } catch (err) {
      alert('Failed to update bill status');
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
          Billing ({bills.length})
        </h2>
        <button
          onClick={fetchBills}
          className="flex items-center gap-2 px-4 py-2 text-white rounded-lg shadow-md hover-lift"
          style={{ backgroundColor: 'var(--color-primary)' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden animate-slideUp">
        <table className="w-full">
          <thead style={{ backgroundColor: 'var(--color-bg)' }}>
            <tr>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Bill ID</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Patient</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Phone</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Total Amount</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Bill Date</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Status</th>
              <th className="text-left py-3 px-4 text-sm font-semibold" style={{ color: 'var(--color-text)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bills.map((bill, index) => (
              <tr 
                key={bill.bill_id} 
                className={`border-t animate-slideUp stagger-${Math.min(index + 1, 6)}`}
                style={{ 
                  borderColor: 'var(--color-border)',
                  transition: 'background-color 200ms ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-bg)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td className="py-3 px-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>{bill.bill_id}</td>
                <td className="py-3 px-4 text-sm font-medium" style={{ color: 'var(--color-text)' }}>{bill.patient_name}</td>
                <td className="py-3 px-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>{bill.phone}</td>
                <td className="py-3 px-4 text-sm font-bold" style={{ color: 'var(--color-accent)' }}>${parseFloat(bill.total_amount).toFixed(2)}</td>
                <td className="py-3 px-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>{new Date(bill.bill_date).toLocaleDateString()}</td>
                <td className="py-3 px-4">
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-semibold inline-block"
                    style={{
                      backgroundColor: bill.payment_status === 'Paid' ? 'var(--color-accent-light)' :
                                     bill.payment_status === 'Pending' ? '#FEF3C7' :
                                     bill.payment_status === 'Partial' ? '#FFEDD5' :
                                     '#F1F5F9',
                      color: bill.payment_status === 'Paid' ? 'var(--color-accent)' :
                             bill.payment_status === 'Pending' ? '#B45309' :
                             bill.payment_status === 'Partial' ? '#C2410C' :
                             'var(--color-text-muted)',
                      transition: 'transform 200ms ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    {bill.payment_status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  {bill.payment_status !== 'Paid' && (
                    <button
                      onClick={() => handleMarkAsPaid(bill.bill_id)}
                      className="flex items-center gap-1 px-3 py-1 text-white rounded-lg text-sm"
                      style={{ 
                        backgroundColor: 'var(--color-accent)',
                        transition: 'all 200ms ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--color-accent-hover)';
                        e.currentTarget.style.transform = 'translateY(-1px)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 166, 126, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--color-accent)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <CheckCircle size={14} />
                      Mark Paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Billing;
