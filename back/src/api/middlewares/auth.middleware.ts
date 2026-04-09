import { TokenPayload } from "@shared/application/security/token-payload";
import { Role } from "@user/domain/role.enum";
import { NextFunction, Request, Response } from "express";
import { DIContainer } from "types/di-container";

declare module 'express-serve-static-core' {
    interface Request {
        user?: TokenPayload;
    }
}

export const authMiddleware = (container: DIContainer) => {
    return async (req: Request, res: Response, next: NextFunction) : Promise<any> => {
        try {
            const token = req.cookies?.accessToken

            if (!token) {
                return res.jsonError('Unauthorized', 401);
            }

            const user = await container.resolve('authenticator').authenticate(token);
            if (!user) {
                return res.jsonError('Unauthorized', 401);
            }

            req.user = {
                userId: user.props.id,
                email: user.props.email,
                role: Role[user.props.role]
            };

            next();
        } catch (error) {
            return res.jsonError('Unauthorized', 401);
        }
    }
}