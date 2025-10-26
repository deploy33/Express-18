require('dotenv').config()
const express = require('express')
const sequelize = require('./db')
const models = require('./models/models.js')
const cors = require('cors')
const fileUpload = require('express-fileupload')
const path = require('path')
const router = require('./routes/index.js')
const errorHandler = require('./middleware/errorHandlingMiddleware.js')

const PORT = process.env.PORT || 5001

const app = express()
app.use(cors())
app.use(express.json())
app.use(fileUpload({}))
app.use('/api', router)
app.use('/static', express.static(path.resolve(__dirname, 'static')))

//Error handler
app.use(errorHandler)

const start = async () => {
	
	try {
	console.log('DB_NAME:', process.env.DB_NAME)
	console.log('DB_USER:', process.env.DB_USER)
	await sequelize.authenticate()
		console.log('DB connected')
	await sequelize.sync({ alter: true })
		console.log('Tables synced!')  // <--- debugging
	 app.listen(PORT, () => console.log(`Launched at ${PORT}`))
	}
	catch(e) {
	console.log('Error during startup:', e)
	}
}

start()
