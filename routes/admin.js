const express = require('express');
const router = express.Router();
const { getAllUsers, approveUser, blockUser, rejectUser } = require('../controllers/adminController');
const auth = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');

router.get('/users', auth, admin, getAllUsers);
router.put('/approve-user/:userId', auth, admin, approveUser);
router.put('/block-user/:userId', auth, admin, blockUser);
router.delete('/reject-user/:userId', auth, admin, rejectUser);

module.exports = router;
