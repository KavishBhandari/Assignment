const commonHelper = require("../../helper/commonHelper");
const responseHelper = require("../../helper/responseHelper");
const { messages, statusCode } = require("../../utils/constant");
const userHelper = require("./userHelper");

class UserController {
  signIn = async (req, res) => {
    const user = await userHelper.checkValidUser(req.body.email);
    await commonHelper.comparePassword(req.body.password, user.password);
    user.dataValues.token = await commonHelper.generateAuthToken(
      { id: user.id, email: user.email },
      process.env.JWT_EXPIRE_TIME
    );
    return responseHelper.sendSuccessRes(
        res,
        messages.USER_SIGNIN_SUCCESS,
        statusCode.success,
        user
    );
  };
}
module.exports = new UserController();
