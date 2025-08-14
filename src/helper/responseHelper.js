class ResponseHelper {
    sendSuccessRes = (res, message, statusCode = 200, data = {}) => {
        return res.status(statusCode).send({
            success: true,
            message: message,
            data
        });
    };
    sendErrorRes = (res, statusCode = 500, message, data = {}) => {
        return res.status(statusCode).send({
            success: false,
            message: message,
            data
        });
    };
}
module.exports = new ResponseHelper();