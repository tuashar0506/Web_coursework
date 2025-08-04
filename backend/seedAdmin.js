const bcrypt = require('bcryptjs');
const { pool } = require('./config/database'); // adjust path if needed

(async () => {
  try {
    const hashedPassword = await bcrypt.hash('haddi', 12);

    await pool.execute(
      `INSERT INTO users (email, password, first_name, last_name, role, is_approved) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      ['admin@lifelink.com', hashedPassword, 'Admin', 'User', 'admin', true]
    );

    console.log('✅ Admin user seeded.');
  } catch (err) {
    console.error('❌ Seeding error:', err.message);
  } finally {
    pool.end();
  }
})();
