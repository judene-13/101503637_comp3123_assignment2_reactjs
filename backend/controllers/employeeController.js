
const Employee = require('../models/Employee');
const { validationResult, matchedData } = require('express-validator');
const { savePicture } = require('../middleware/uploadMiddleware');
const { deletePicture } = require('../utils/imageUtils');

const escapeRegex = (text) => {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

const createEmployee = async (req, res) => {
    let picturePath = '';

    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: 'Invalid employee information',
                errors: errors.array()
            });
        }

        const employeeData = matchedData(req, {
            locations: ['body']
        });

        if (req.file) {
            picturePath = await savePicture(req.file);
        }

        const employee = new Employee({
            ...employeeData,
            profile_picture: picturePath,
            user: req.user._id
        });

        await employee.save();

        res.status(201).json({
            message: 'Employee created successfully',
            employee: employee
        });

    } catch (error) {
        await deletePicture(picturePath);

        console.error('Create employee failed');
        res.status(500).json({
            message: 'Server error'
        });
    }
};

const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find({
            user: req.user._id
        });

        res.status(200).json({
            employees: employees
        });

    } catch (error) {
        console.error('Get employees failed');
        res.status(500).json({
            message: 'Server error'
        });
    }
};

const searchEmployees = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: 'Invalid search information',
                errors: errors.array()
            });
        }

        const searchData = matchedData(req, {
            locations: ['query']
        });

        const filter = {
            user: req.user._id
        };

        if (searchData.department) {
            filter.department = {
                $regex: escapeRegex(searchData.department),
                $options: 'i'
            };
        }

        if (searchData.position) {
            filter.position = {
                $regex: escapeRegex(searchData.position),
                $options: 'i'
            };
        }

        const employees = await Employee.find(filter);

        res.status(200).json({
            employees: employees
        });

    } catch (error) {
        console.error('Search employees failed');
        res.status(500).json({
            message: 'Server error'
        });
    }
};

const getEmployeeById = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: 'Invalid employee ID',
                errors: errors.array()
            });
        }

        const employee = await Employee.findOne({
            _id: req.params.eid,
            user: req.user._id
        });

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.status(200).json({
            employee: employee
        });

    } catch (error) {
        console.error('Get employee failed');
        res.status(500).json({
            message: 'Server error'
        });
    }
};

const updateEmployee = async (req, res) => {
    let newPicture = '';

    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: 'Invalid employee information',
                errors: errors.array()
            });
        }

        const employee = await Employee.findOne({
            _id: req.params.eid,
            user: req.user._id
        });

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        const employeeData = matchedData(req, {
            locations: ['body']
        });

        const oldPicture = employee.profile_picture;

        if (req.file) {
            newPicture = await savePicture(req.file);
            employeeData.profile_picture = newPicture;
        }

        Object.assign(employee, employeeData);

        await employee.save();

        if (newPicture && oldPicture) {
            await deletePicture(oldPicture);
        }

        res.status(200).json({
            message: 'Employee updated successfully',
            employee: employee
        });

    } catch (error) {
        await deletePicture(newPicture);

        console.error('Update employee failed');
        res.status(500).json({
            message: 'Server error'
        });
    }
};

const deleteEmployee = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: 'Invalid employee ID',
                errors: errors.array()
            });
        }

        const employee = await Employee.findOneAndDelete({
            _id: req.query.eid,
            user: req.user._id
        });

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        await deletePicture(employee.profile_picture);

        res.status(204).send();

    } catch (error) {
        console.error('Delete employee failed');
        res.status(500).json({
            message: 'Server error'
        });
    }
};

module.exports = {
    createEmployee,
    getEmployees,
    searchEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
};
