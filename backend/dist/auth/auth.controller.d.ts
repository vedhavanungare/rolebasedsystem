import { Request, Response, NextFunction } from 'express';
import { LoginType, UserType } from '../principal/user.type';
export declare const register: (req: Request<{}, {}, UserType>, res: Response, next: NextFunction) => Promise<void | Response<any, Record<string, any>>>;
export declare const login: (req: Request<{}, {}, LoginType>, res: Response, next: NextFunction) => Promise<void | Response<any, Record<string, any>>>;
//# sourceMappingURL=auth.controller.d.ts.map