const dbHelper = require("../../helper/dbHelper");
const model = require("../../database/models");
const ApiError = require("../../utils/ApiError");
const { statusCode, messages } = require("../../utils/constant");
class UserHelper {
    checkValidUser = async(email) => {
        const userData = await dbHelper.getData(
            model.user,
            ["id", "email", "password"],
            {
                where: { email :email}
            },
            true
        )
        
        if(!userData){
            throw ApiError.customError(statusCode.BadRequest, messages.INVALID_CREDENTIALS);
        }
        return userData;
    }
};
module.exports = new UserHelper();