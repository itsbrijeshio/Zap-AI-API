import { Response } from "express";

const response = (
  res: Response,
  status: number = 200,
  data?: Record<string, string | unknown>
) => {
  const message = data?.message || "Success";
  delete data?.message;
  return res.status(status).json({
    code: status,
    success: true,
    message,
    data,
  });
};

export default response;
