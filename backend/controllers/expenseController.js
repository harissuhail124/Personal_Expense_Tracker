const mongoose = require('mongoose');
const Expense = require('../models/Expense');

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// Helper to check if a date value is valid
function parseValidDate(value) {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

// Format Mongoose validation errors cleanly
function formatValidationError(err) {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return messages.join('. ');
  }
  if (err.name === 'CastError') {
    return `Invalid value for field "${err.path}".`;
  }
  return err.message || 'Validation failed.';
}

// GET /api/expenses
exports.getAllExpenses = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }
    const expenses = await Expense.find(filter).sort({ date: -1, createdAt: -1 });
    return res.status(200).json(expenses);
  } catch (err) {
    return next(err);
  }
};

// GET /api/expenses/:id
exports.getExpenseById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(404).json({ message: 'Expense record not found.' });
    }

    const expense = await Expense.findById(id);
    if (!expense) {
      return res.status(404).json({ message: 'Expense record not found.' });
    }

    return res.status(200).json(expense);
  } catch (err) {
    return next(err);
  }
};

// POST /api/expenses
exports.createExpense = async (req, res, next) => {
  try {
    const { title, amount, category, date, type } = req.body || {};

    if (typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({ message: 'Title is required and must be a non-empty string.' });
    }

    const numericAmount = Number(amount);
    if (amount === undefined || amount === null || amount === '' || Number.isNaN(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({ message: 'Amount is required and must be a number greater than 0.' });
    }

    const validDate = parseValidDate(date);
    if (!validDate) {
      return res.status(400).json({ message: 'A valid date is required.' });
    }

    const expense = new Expense({
      title: title.trim(),
      amount: numericAmount,
      category,
      date: validDate,
      type,
    });

    const saved = await expense.save();
    return res.status(201).json(saved);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ message: formatValidationError(err) });
    }
    return next(err);
  }
};

// PUT /api/expenses/:id
exports.updateExpense = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(404).json({ message: 'Expense record not found.' });
    }

    const { title, amount, category, date, type } = req.body || {};

    const updateData = {};

    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim().length === 0) {
        return res.status(400).json({ message: 'Title must be a non-empty string.' });
      }
      updateData.title = title.trim();
    }

    if (amount !== undefined) {
      const numericAmount = Number(amount);
      if (amount === null || amount === '' || Number.isNaN(numericAmount) || numericAmount <= 0) {
        return res.status(400).json({ message: 'Amount must be a number greater than 0.' });
      }
      updateData.amount = numericAmount;
    }

    if (category !== undefined) {
      updateData.category = category;
    }

    if (date !== undefined) {
      const validDate = parseValidDate(date);
      if (!validDate) {
        return res.status(400).json({ message: 'Please provide a valid date.' });
      }
      updateData.date = validDate;
    }

    if (type !== undefined) {
      updateData.type = type;
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: 'At least one field is required to update.' });
    }

    const updated = await Expense.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: 'Expense record not found.' });
    }

    return res.status(200).json(updated);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ message: formatValidationError(err) });
    }
    return next(err);
  }
};

// DELETE /api/expenses/:id
exports.deleteExpense = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(404).json({ message: 'Expense record not found.' });
    }

    const deleted = await Expense.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Expense record not found.' });
    }

    return res.status(200).json({ message: 'Expense record deleted successfully.', deleted });
  } catch (err) {
    return next(err);
  }
};
