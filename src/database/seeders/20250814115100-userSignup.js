'use strict';

const commonHelper = require('../../helper/commonHelper');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {}); only able to login with credentials-
    Email: admin@codesfortomorrow.com

    */
   await queryInterface.bulkInsert('user', [{
        email: 'admin@codesfortomorrow.com',
        password: await commonHelper.hashPassword("Admin123!@#")
      }], {});
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
