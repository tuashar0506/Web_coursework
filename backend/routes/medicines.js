const express = require('express');
const router = express.Router();
const medicineController = require('../controllers/medicineController');

// Public routes
router.get('/', medicineController.getAllMedicines);
router.get('/search', medicineController.searchMedicines);
router.get('/:medicine_id', medicineController.getMedicineById);
router.get('/:medicine_id/availability', medicineController.getMedicineAvailability);

// Pharmacy routes
router.get('/pharmacies', medicineController.getAllPharmacies);
router.get('/pharmacies/search', medicineController.searchPharmacies);
router.get('/pharmacies/24-hour', medicineController.get24HourPharmacies);
router.get('/pharmacies/:pharmacy_id', medicineController.getPharmacyById);
router.get('/pharmacies/:pharmacy_id/inventory', medicineController.getPharmacyInventory);

module.exports = router; 