const errorMiddleware = (error, req, res, next) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal Server Error";

  if (error.name === "ValidationError") {
    statusCode = 400;
    message = "Invalid data provided";
  }

  if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID";
  }

  if (error.code === 11000) {
    statusCode = 409;
    message = "This data already exists";
  }

  if (statusCode >= 500) {
    console.error(error);
    message = "Internal Server Error";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorMiddleware;