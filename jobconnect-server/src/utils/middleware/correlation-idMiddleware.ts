import { Request, Response, NextFunction } from "express";
import { randomUUID } from "crypto";

export const correlationIdMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const incomingId = req.headers["x-correlation-id"] as string;

    const correlationId = incomingId || randomUUID();

    req.correlationId = correlationId;
    res.setHeader("x-correlation-id", correlationId);

    next();
};