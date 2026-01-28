import { Response, NextFunction } from "express";
import { AuthRequest } from "./authenticate.middleware";
export declare const authorize: (...allowedRoles: string[]) => (req: AuthRequest, res: Response, next: NextFunction) => void;
//# sourceMappingURL=authorizeRole.middleware.d.ts.map