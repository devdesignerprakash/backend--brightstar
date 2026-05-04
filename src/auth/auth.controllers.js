import { EnvConfigurations } from "../utils/constants.js";
import { generateRefreshToken, generateToken } from "../utils/generateToken.js";
import AuthServices from "./auth.service.js";

class AuthControllers {
    static async login(req, res) {
        try {
            const user = await AuthServices.login(req.body)
            const authToken = generateToken(user?.id, user?.role)
            const refreshToken = generateRefreshToken(user?.id, user?.role)
            res.cookie("access-token", authToken, {
                httpOnly: true,
                sameSite: "none",
                maxAge: 15 * 60 * 1000,  // 15 min in milliseconds
                secure: EnvConfigurations.NODE_ENV === 'production',  // true in production, false in dev
                path: "/"
            })
             res.cookie("refresh-token", refreshToken, {
                httpOnly: true,
                sameSite: "none",
                maxAge: 7*24*60* 60 * 1000,  // 7days in milliseconds
                secure:EnvConfigurations.NODE_ENV === 'production',  // true in production, false in dev
                path: "/"
            })
            const {password,...safeUser}=user
            res.status(200).json({ message: 'user logged in successfully', safeUser })
        } catch (error) {
            res.status(error.statusCode||500).json(error.message)
        }
    }

}
export default AuthControllers;