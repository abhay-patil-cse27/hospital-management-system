const pool = require('../config/db');

const getDashboardStats = async (req, res, next) => {
  try {
    const totalPatients = await pool.query('SELECT COUNT(*) as count FROM patients');
    const totalDoctors = await pool.query('SELECT COUNT(*) as count FROM doctors');
    const totalAppointments = await pool.query('SELECT COUNT(*) as count FROM appointments');
    const todaysAppointments = await pool.query("SELECT COUNT(*) as count FROM appointments WHERE appointment_date = CURRENT_DATE");
    const currentAdmissions = await pool.query("SELECT COUNT(*) as count FROM admissions WHERE status = 'Admitted'");
    const pendingBills = await pool.query("SELECT COALESCE(SUM(total_amount), 0) as total FROM billing WHERE payment_status IN ('Pending', 'Partial')");
    const availableRooms = await pool.query("SELECT COUNT(*) as count FROM rooms WHERE is_available = TRUE");
    const recentAppointments = await pool.query(`
      SELECT a.appointment_id, a.appointment_date, a.appointment_time, a.status,
        CONCAT(p.first_name, ' ', p.last_name) as patient_name,
        CONCAT(d.first_name, ' ', d.last_name) as doctor_name
      FROM appointments a
      JOIN patients p ON a.patient_id = p.patient_id
      JOIN doctors d ON a.doctor_id = d.doctor_id
      WHERE a.appointment_date >= CURRENT_DATE
      ORDER BY a.appointment_date, a.appointment_time
      LIMIT 10
    `);

    res.json({
      success: true,
      data: {
        totalPatients: parseInt(totalPatients.rows[0].count),
        totalDoctors: parseInt(totalDoctors.rows[0].count),
        totalAppointments: parseInt(totalAppointments.rows[0].count),
        todaysAppointments: parseInt(todaysAppointments.rows[0].count),
        currentAdmissions: parseInt(currentAdmissions.rows[0].count),
        pendingBillsTotal: parseFloat(pendingBills.rows[0].total),
        availableRooms: parseInt(availableRooms.rows[0].count),
        recentAppointments: recentAppointments.rows
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats
};
