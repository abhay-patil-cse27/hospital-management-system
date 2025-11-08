const pool = require('../config/db');

const getPatientMedicalRecords = async (req, res, next) => {
  try {
    const { patientId } = req.params;
    const result = await pool.query(`
      SELECT mr.*, 
        CONCAT(d.first_name, ' ', d.last_name) as doctor_name,
        d.specialization
      FROM medical_records mr
      JOIN doctors d ON mr.doctor_id = d.doctor_id
      WHERE mr.patient_id = $1
      ORDER BY mr.visit_date DESC
    `, [patientId]);
    
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    next(error);
  }
};

const createMedicalRecord = async (req, res, next) => {
  try {
    const { patient_id, doctor_id, visit_date, symptoms, diagnosis, treatment, follow_up_date } = req.body;
    
    const result = await pool.query(
      `INSERT INTO medical_records (patient_id, doctor_id, visit_date, symptoms, diagnosis, treatment, follow_up_date) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [patient_id, doctor_id, visit_date || new Date(), symptoms, diagnosis, treatment, follow_up_date]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Medical record created successfully'
    });
  } catch (error) {
    next(error);
  }
};

const addPrescription = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { medicine_name, dosage, frequency, duration_days, instructions } = req.body;
    
    const result = await pool.query(
      `INSERT INTO prescriptions (record_id, medicine_name, dosage, frequency, duration_days, instructions) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [id, medicine_name, dosage, frequency, duration_days, instructions]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Prescription added successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPatientMedicalRecords,
  createMedicalRecord,
  addPrescription
};
