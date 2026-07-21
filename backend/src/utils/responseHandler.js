const response = (res, statusCode, message, data) => {
    let success = (statusCode >= 200 && statusCode < 300)
    res.json({
        success,
        statusCode,
        message,
        data
    });
}

export default response;