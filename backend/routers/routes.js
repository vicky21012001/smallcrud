
const express = require('express');

const router = express.Router()

const crudApi = require('../controller/crud')

router.post('/createcrud',crudApi.createCrud)
router.get('/getcrud',crudApi.getCrud)
router.post('/updatecrud',crudApi.updateCrud)
router.post('/deletecrud',crudApi.deleteCrud)




module.exports = router;

