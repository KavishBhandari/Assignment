const bcrypt = require("bcrypt");
const Jwt = require("jsonwebtoken");

const ApiError = require("../utils/ApiError");
const { statusCode, messages } = require("../utils/constant");

class CommonHelper {
    hashPassword = async (password) => {
        const genSalt = await bcrypt.genSalt(10);
        return await bcrypt.hash(password, genSalt);
    };
    comparePassword = async (bodyPassword, savedPassword) => {
        if (!(await bcrypt.compare(bodyPassword, savedPassword))) {
            throw ApiError.customError(statusCode.BadRequest, messages.INVAILD_CREDENTIAL);
        }
        return true;
    };
    generateAuthToken = async (data, expireTime) => {
        return Jwt.sign(data, process.env.JWT_SECERT_KEY, {
            expiresIn: expireTime
        });
    };
    verifySignature = async (signature) => {
        return Jwt.verify(signature, process.env.JWT_SECERT_KEY);
    }
    isTokenExpires = async (token) => {
        const payloadBase64 = token.split(".")[1];
        const decodeJson = Buffer.from(payloadBase64, "base64").toString();
        const decoded = JSON.parse(decodeJson);
        const exp = decoded.exp;
        const expired = Date.now() >= exp * 1000;
        return expired;
    }
};
module.exports = new CommonHelper();