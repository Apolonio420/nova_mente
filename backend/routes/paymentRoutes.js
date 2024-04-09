const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/PaymentController');

router.post('/create_preference', paymentController.createPaymentPreference.bind(paymentController));
router.post('/notifications', paymentController.handlePaymentNotification.bind(paymentController));

module.exports = router;
