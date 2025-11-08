const pool = require('../config/db');

const getAllDoctors = async (req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT d.*, dept.department_name 
      FROM doctors d 
      LEFT JOIN departments dept ON d.department_id = dept.department_id 
      ORDER BY d.last_name, d.first_name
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

const getDoctorById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`
      SELECT d.*, dept.department_name 
      FROM doctors d 
      LEFT JOIN departments dept ON d.department_id = dept.department_id 
      WHERE d.doctor_id = $1
    `, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Doctor not found'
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

const getDoctorSchedule = async (req, res, next) => {
  try {
    const { id, date } = req.params;
    const result = await pool.query('SELECT * FROM get_doctor_schedule($1, $2)', [id, date]);
    
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    next(error);
  }
};

const getAvailableSlots = async (req, res, next) => {
  try {
    const { id, date } = req.params;
    const result = await pool.query('SELECT * FROM get_available_slots($1, $2)', [id, date]);
    
    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    next(error);
  }
};

const createDoctor = async (req, res, next) => {
  try {
    const { first_name, last_name, specialization, phone, email, department_id, consultation_fee, years_of_experience } = req.body;
    
    const result = await pool.query(
      `INSERT INTO doctors (first_name, last_name, specialization, phone, email, department_id, consultation_fee, years_of_experience) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [first_name, last_name, specialization, phone, email, department_id, consultation_fee, years_of_experience]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Doctor created successfully'
    });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({
        success: false,
        error: 'Phone or email already exists'
      });
    }
    next(error);
  }
};

const updateDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, specialization, phone, email, department_id, consultation_fee, years_of_experience, is_available } = req.body;
    
    const result = await pool.query(
      `UPDATE doctors SET first_name = $1, last_name = $2, specialization = $3, phone = $4, email = $5, 
       department_id = $6, consultation_fee = $7, years_of_experience = $8, is_available = $9 
       WHERE doctor_id = $10 RETURNING *`,
      [first_name, last_name, specialization, phone, email, department_id, consultation_fee, years_of_experience, is_available, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Doctor not found'
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Doctor updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

const deleteDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM doctors WHERE doctor_id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Doctor not found'
      });
    }

    res.json({
      success: true,
      message: 'Doctor deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllDoctors,
  getDoctorById,
  getDoctorSchedule,
  getAvailableSlots,
  createDoctor,
  updateDoctor,
  deleteDoctor
};
