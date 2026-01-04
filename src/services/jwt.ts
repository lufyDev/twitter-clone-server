import JWT from "jsonwebtoken"
import type { User } from "../generated/prisma/client.js";

const JWT_SECRET = "$@uper123"

class JWTService {
    public static generateTokenForUser(user: User) {
        const payload = {
            id: user?.id,
            email: user?.email
        }
        const token = JWT.sign(payload, JWT_SECRET);
        return token
    }
}

export default JWTService;