const mongoose = require('mongoose');

const CATEGORIES = ['Food', 'Travel', 'Bills', 'Other'];
const TYPES = ['Income', 'Expense'];

const expenseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [1, 'Title cannot be empty'],
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: CATEGORIES,
        message: 'Category must be one of: Food, Travel, Bills, Other',
      },
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
    type: {
      type: String,
      required: [true, 'Type is required'],
      enum: {
        values: TYPES,
        message: 'Type must be either Income or Expense',
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Expense', expenseSchema);
