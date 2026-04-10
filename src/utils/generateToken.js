import jwt from 'jsonwebtoken'
import { EnvConfigurations } from './constants.js'

export const generateToken=(id,role)=>{
    const accessToken= jwt.sign({id,role},EnvConfigurations.ACCESS_TOKEN_SECRET,{
        expiresIn:"15m"
    })
    return accessToken
}
export const generateRefreshToken=(id,role)=>{
    const refreshToken= jwt.sign({id,role},EnvConfigurations.REFRESH_TOKEN_SECRET,{
        expiresIn:"7d"
    })
    return refreshToken
}