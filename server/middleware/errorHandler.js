export function notFoundHandler(req, res, next) {
  const error = new Error(
    `The requested resource ${req.originalUrl} was not found.`
  );

  error.statusCode = 404;
  next(error);
}

export function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || 500;

  console.error(error);

  if (req.accepts("html") && !req.originalUrl.startsWith("/api")) {
    return res.status(statusCode).render("error", {
      title: "Application Error",
      statusCode,
      message:
        statusCode === 500
          ? "An unexpected server error occurred."
          : error.message
    });
  }

  return res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "An unexpected server error occurred."
        : error.message,
    details: error.details ?? undefined
  });
}