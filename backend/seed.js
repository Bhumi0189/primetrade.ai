require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Task = require('./models/Task');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Task.deleteMany();

    console.log('Existing data cleared');

    // Hash passwords before creating users
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Password123', salt);

    // Create demo users
    const users = await User.create([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: hashedPassword,
        bio: 'Full-stack developer',
        phone: '+1234567890',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: hashedPassword,
        bio: 'UI/UX Designer',
        phone: '+0987654321',
      },
    ]);

    console.log('Users created');

    // Create demo tasks
    const tasks = await Task.create([
      {
        title: 'Complete project documentation',
        description: 'Write comprehensive documentation for the API',
        status: 'in-progress',
        priority: 'high',
        dueDate: new Date('2026-02-15'),
        user: users[0]._id,
      },
      {
        title: 'Review pull requests',
        description: 'Review and merge pending pull requests',
        status: 'pending',
        priority: 'medium',
        dueDate: new Date('2026-02-10'),
        user: users[0]._id,
      },
      {
        title: 'Design new landing page',
        description: 'Create mockups for the new landing page',
        status: 'completed',
        priority: 'high',
        dueDate: new Date('2026-02-05'),
        user: users[1]._id,
      },
    ]);

    console.log('Tasks created');

    console.log('\n=== DEMO CREDENTIALS ===');
    console.log('User 1:');
    console.log('  Email: john@example.com');
    console.log('  Password: Password123');
    console.log('\nUser 2:');
    console.log('  Email: jane@example.com');
    console.log('  Password: Password123');
    console.log('========================\n');

    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
