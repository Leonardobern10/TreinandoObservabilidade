import { httpRequestDurationMicroseconds } from "../metrics/metrics"
import { Request, Response, NextFunction } from "express";

export const metricsMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const end = httpRequestDurationMicroseconds.startTimer();
    res.on("finish", () => {
        end({ method: req.method, route: req.path, status_code: res.statusCode});
    });
    next();
}