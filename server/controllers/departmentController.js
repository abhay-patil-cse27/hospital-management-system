const pool = require('../config/db');

const getAllDepartments = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM departments ORDER BY department_name');
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    next(error);
  }
};

const getDepartmentById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM departments WHERE department_id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Department not found'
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

const createDepartment = async (req, res, next) => {
  try {
    const { department_name, location, contact_extension } = req.body;
    
    const result = await pool.query(
      'INSERT INTO departments (department_name, location, contact_extension) VALUES ($1, $2, $3) RETURNING *',
      [department_name, location, contact_extension]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Department created successfully'
    });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({
        success: false,
        error: 'Department name already exists'
      });
    }
    next(error);
  }
};

const updateDepartment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { department_name, location, contact_extension } = req.body;
    
    const result = await pool.query(
      'UPDATE departments SET department_name = $1, location = $2, contact_extension = $3 WHERE department_id = $4 RETURNING *',
      [department_name, location, contact_extension, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Department not found'
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Department updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

const deleteDepartment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM departments WHERE department_id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Department not found'
      });
    }

    res.json({
      success: true,
      message: 'Department deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllDepartments,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartment
};
