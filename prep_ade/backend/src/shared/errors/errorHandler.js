export function errorHandler(error, request, response) {
    console.log(error)

    const statusCode = error.statusCode || 500
    const message = error.message || "Internal server error"

    response.status(statusCode).json({
        success: true,
        statusCode,
        message
    })
}