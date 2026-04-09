import { Role } from "@user/domain/role.enum";
import { NextFunction, Request, Response } from "express";
import { DIContainer } from "types/di-container";

export const optionalAuthMiddleware = (container: DIContainer) => {
    return async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try {
            const token = req.cookies?.accessToken;
            if (!token) return next();

            const user = await container.resolve('authenticator').authenticate(token);
            if (!user) return next();

            req.user = {
                userId: user.props.id,
                email: user.props.email,
                role: Role[user.props.role]
            };
        } catch {
            // Token invalid — continue without auth
        }
        next();
    }
}
