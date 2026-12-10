import type { NextFunction, Request, Response } from "express";

export function fakeUser(req: Request, res: Response, next: NextFunction): void {
  const header = req.get("x-user-id");

  if (header !== undefined) {
    req.user = { id: Number(header) };
  }

  next();
}