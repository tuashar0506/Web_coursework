const { pool } = require('../config/database');

// Get all medicines
const getAllMedicines = async (req, res) => {
  try {
    const [medicines] = await pool.execute(
      'SELECT * FROM medicines ORDER BY name'
    );

    res.json({ medicines });
  } catch (error) {
    console.error('Get medicines error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get medicine by ID
const getMedicineById = async (req, res) => {
  try {
    const { medicine_id } = req.params;

    const [medicines] = await pool.execute(
      'SELECT * FROM medicines WHERE id = ?',
      [medicine_id]
    );

    if (medicines.length === 0) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    res.json({ medicine: medicines[0] });
  } catch (error) {
    console.error('Get medicine error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Search medicines
const searchMedicines = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ message: 'Search query required' });
    }

    const [medicines] = await pool.execute(
      'SELECT * FROM medicines WHERE name LIKE ? OR description LIKE ? ORDER BY name',
      [`%${query}%`, `%${query}%`]
    );

    res.json({ medicines });
  } catch (error) {
    console.error('Search medicines error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all pharmacies
const getAllPharmacies = async (req, res) => {
  try {
    const [pharmacies] = await pool.execute(
      'SELECT * FROM pharmacies ORDER BY name'
    );

    res.json({ pharmacies });
  } catch (error) {
    console.error('Get pharmacies error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get pharmacy by ID
const getPharmacyById = async (req, res) => {
  try {
    const { pharmacy_id } = req.params;

    const [pharmacies] = await pool.execute(
      'SELECT * FROM pharmacies WHERE id = ?',
      [pharmacy_id]
    );

    if (pharmacies.length === 0) {
      return res.status(404).json({ message: 'Pharmacy not found' });
    }

    res.json({ pharmacy: pharmacies[0] });
  } catch (error) {
    console.error('Get pharmacy error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get medicine availability in pharmacies
const getMedicineAvailability = async (req, res) => {
  try {
    const { medicine_id } = req.params;

    const [availability] = await pool.execute(`
      SELECT 
        p.id as pharmacy_id,
        p.name as pharmacy_name,
        p.address as pharmacy_address,
        p.phone as pharmacy_phone,
        p.is_24_hours,
        pm.price,
        pm.in_stock,
        m.name as medicine_name,
        m.description as medicine_description
      FROM pharmacy_medicines pm
      JOIN pharmacies p ON pm.pharmacy_id = p.id
      JOIN medicines m ON pm.medicine_id = m.id
      WHERE pm.medicine_id = ?
      ORDER BY p.name
    `, [medicine_id]);

    res.json({ availability });
  } catch (error) {
    console.error('Get medicine availability error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Search pharmacies by location
const searchPharmacies = async (req, res) => {
  try {
    const { location } = req.query;

    if (!location) {
      return res.status(400).json({ message: 'Location query required' });
    }

    const [pharmacies] = await pool.execute(
      'SELECT * FROM pharmacies WHERE address LIKE ? ORDER BY name',
      [`%${location}%`]
    );

    res.json({ pharmacies });
  } catch (error) {
    console.error('Search pharmacies error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get 24-hour pharmacies
const get24HourPharmacies = async (req, res) => {
  try {
    const [pharmacies] = await pool.execute(
      'SELECT * FROM pharmacies WHERE is_24_hours = TRUE ORDER BY name'
    );

    res.json({ pharmacies });
  } catch (error) {
    console.error('Get 24-hour pharmacies error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get pharmacy inventory
const getPharmacyInventory = async (req, res) => {
  try {
    const { pharmacy_id } = req.params;

    const [inventory] = await pool.execute(`
      SELECT 
        m.id as medicine_id,
        m.name as medicine_name,
        m.description as medicine_description,
        m.dosage,
        m.side_effects,
        pm.price,
        pm.in_stock
      FROM pharmacy_medicines pm
      JOIN medicines m ON pm.medicine_id = m.id
      WHERE pm.pharmacy_id = ?
      ORDER BY m.name
    `, [pharmacy_id]);

    res.json({ inventory });
  } catch (error) {
    console.error('Get pharmacy inventory error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAllMedicines,
  getMedicineById,
  searchMedicines,
  getAllPharmacies,
  getPharmacyById,
  getMedicineAvailability,
  searchPharmacies,
  get24HourPharmacies,
  getPharmacyInventory
}; 