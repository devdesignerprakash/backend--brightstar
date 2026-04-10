import express from 'express'
import AuthControllers from './auth.controllers.js'
 
const authRoutes= express.Router()

authRoutes.post('/login',AuthControllers.login)

export default authRoutes;