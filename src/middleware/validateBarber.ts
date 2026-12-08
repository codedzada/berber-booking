import type { Request, Response, NextFunction } from "express"

const ALLOWED_STATUSES = ["open", "booked", "cancelled"];

export default function validateBarber(req: Request, res: Response, next: NextFunction): void {
  const { name, specialty, experienceYears, price, status } = req.body || {};
  const details = [];

  if (typeof name !== "string" || name.trim() === "") {
    details.push("name is required");
  }

  if (typeof specialty !== "string" || specialty.trim() === "") {
    details.push("specialty is required");
  }

  if (typeof price !== "number" || Number.isNaN(price) || price < 0) {
    details.push("price must be a number greater than or equal to 0");
  }

  if (
    typeof experienceYears !== "number" ||
    Number.isNaN(experienceYears) ||
    experienceYears < 0
  ) {
    details.push("experienceYears must be a number greater than or equal to 0");
  }

  if (status !== undefined && !ALLOWED_STATUSES.includes(status)) {
    details.push("status must be one of: open, booked, cancelled");
  }

  if (details.length > 0) {
     res.status(400).json({ details });
     return
  }

  next();
}