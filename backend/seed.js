const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Expense = require('./models/Expense');

dotenv.config();

const sampleRecords = [
  {
    title: 'Monthly Freelance Stipend',
    amount: 45000,
    category: 'Other',
    date: new Date('2026-12-01'),
    type: 'Income',
  },
  {
    title: 'University Cafeteria Lunch',
    amount: 850,
    category: 'Food',
    date: new Date('2026-12-05'),
    type: 'Expense',
  },
  {
    title: 'Bus Pass Renewal',
    amount: 2500,
    category: 'Travel',
    date: new Date('2026-12-08'),
    type: 'Expense',
  },
  {
    title: 'Electricity & Internet Bill',
    amount: 6400,
    category: 'Bills',
    date: new Date('2026-12-12'),
    type: 'Expense',
  },
  {
    title: 'Weekend Grocery Run',
    amount: 3200,
    category: 'Food',
    date: new Date('2026-12-18'),
    type: 'Expense',
  },
];

async function seed() {
  try {
    await connectDB();
    await Expense.deleteMany({});
    const inserted = await Expense.insertMany(sampleRecords);
    console.log(`Inserted ${inserted.length} sample records.`);
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

seed();
