const uuid = require('uuid')
const path = require('path')
const {Device} = require('../models/models.js')
const ApiError = require('../error/ApiError.js');
const {Type, Brand} = require("../models/models");

class DeviceController {
    async create(req, res, next) {
        try {
            const {name, price, brandId, typeId, info} = req.body

            const {img} = req.files
            let fileName = uuid.v4() + '.jpg'
            img.mv(path.resolve(__dirname, '..', 'static', fileName))


            console.log('BODY:', req.body)
            console.log('FILES:', req.files)

            const device = await Device.create({name, price, brandId, typeId, img: fileName})
            return res.json(device)
        } catch(e) {
            next(ApiError.badRequest(e.message))
        }
    }
    async getAll(req, res) {
        let {brandId, typeId} = req.query
        let devices
        if(!brandId && !typeId) {
            devices = await Device.findAll()
        }
        if(brandId && !typeId) {
            devices = await Device.findAll({where: {brandId}})
        }
        if(!brandId && typeId) {
            devices = await Device.findAll({where: {typeId}})
        }
        if(brandId && typeId) {
            devices = await Device.findAll({where: {brandId, typeId}})
        }
        return res.json(devices)

    }
    async getOne(req, res) {
        const query = req.query
        res.json(query)
    }
}


module.exports = new DeviceController()