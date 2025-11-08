const pool = require('../config/db');

const getAllAppointments = async (req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT a.*, 
        CONCAT(p.first_name, ' ', p.last_name) as patient_name,
        CONCAT(d.first_name, ' ', d.last_name) as doctor_name,
        d.specialization
      FROM appointments a
      JOIN patients p ON a.patient_id = p.patient_id
      JOIN doctors d ON a.doctor_id = d.doctor_id
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `);
    
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    next(error);
  }
};

const getAppointmentById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`
      SELECT a.*, 
        CONCAT(p.first_name, ' ', p.last_name) as patient_name,
        CONCAT(d.first_name, ' ', d.last_name) as doctor_name
      FROM appointments a
      JOIN patients p ON a.patient_id = p.patient_id
      JOIN doctors d ON a.doctor_id = d.doctor_id
      WHERE a.appointment_id = $1
    `, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Appointment not found'
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
};

const getTodaysAppointments = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM todays_appointments');
    
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    next(error);
  }
};

const bookAppointment = async (req, res, next) => {
  try {
    const { patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit } = req.body;
    
    const result = await pool.query(
      'SELECT book_appointment($1, $2, $3, $4, $5) as appointment_id',
      [patient_id, doctor_id, appointment_date, appointment_time, reason_for_visit]
    );

    const appointmentId = result.rows[0].appointment_id;
    const appointment = await pool.query('SELECT * FROM appointments WHERE appointment_id = $1', [appointmentId]);

    res.status(201).json({
      success: true,
      data: appointment.rows[0],
      message: 'Appointment booked successfully'
    });
  } catch (error) {
    if (error.message.includes('not available') || error.message.includes('already booked')) {
      return res.status(400).json({
        success: false,
        error: error.message
      });
    }
    next(error);
  }
};

const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    
    const result = await pool.query(
      'SELECT update_appointment_status($1, $2, $3) as success',
      [id, status, notes]
    );

    if (!result.rows[0].success) {
      return res.status(404).json({
        success: false,
        error: 'Appointment not found'
      });
    }

    const appointment = await pool.query('SELECT * FROM appointments WHERE appointment_id = $1', [id]);

    res.json({
      success: true,
      data: appointment.rows[0],
      message: 'Appointment status updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

const cancelAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "UPDATE appointments SET status = 'Cancelled' WHERE appointment_id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Appointment not found'
      });
    }

    res.json({
      success: true,
      message: 'Appointment cancelled successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllAppointments,
  getAppointmentById,
  getTodaysAppointments,
  bookAppointment,
  updateAppointmentStatus,
  cancelAppointment
};
