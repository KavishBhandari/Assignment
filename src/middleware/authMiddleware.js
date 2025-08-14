const commonHelper = require("../helper/commonHelper");
const dbHelper = require("../helper/dbHelper");
const responseHelper = require("../helper/responseHelper");
const ApiError = require("../utils/ApiError");
const { statusCode, messages } = require("../utils/constant");
const model = require("../database/models")

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.headers["authorization"];

        if (!token) {
            throw ApiError.customError(statusCode.Unauthorized, messages.AUTHENTICATION_TOKEN_MISSING);
        }
        if (await commonHelper.isTokenExpires(token)) {
            throw ApiError.customError(statusCode.BadRequest, messages.AUTHENTICATION_TOKEN_Expired);
        }

        const verificationRes = await commonHelper.verifySignature(token);

        const findUser = await dbHelper.getData(
            model.user,
            ["id", "email"],
            { where: { id: verificationRes.id } },
            true
        );

        if (!findUser)
            throw ApiError.customError(statusCode.Unauthorized, messages.UNAUTHORIZED_USER);

        req.user = findUser.dataValues;

        next();

    } catch (error) {
        return responseHelper.sendErrorRes(
            res,
            error.statusCode ? error.statusCode : statusCode.InternalServerError,
            error.message ? error.message : messages.INTERNAL_SERVER_ERROR,
            {}
        )
    }
};
module.exports = authMiddleware;