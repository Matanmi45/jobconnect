import { NextFunction, Request, Response } from 'express';

function asyncHandler(callback: any) {
    return (req: Request, res: Response, next: NextFunction) => {
        callback(req, res, next).catch(next);
    };
}

export default asyncHandler;