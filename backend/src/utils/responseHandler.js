const response = (res, statusCode, message, data) => {
    let success = (statusCode >= 200 && statusCode < 300)
    return res.status(statusCode).json({
        success,
        statusCode,
        message,
        data
    });
}

export default response;