const { expect } = require('chai');
const SignupPage = require('../pages/SignupPage');
const data = require('../utils/testData');

describe('User signup', () => {

    it('User signs up with valid credentials', async () => {

        await SignupPage.open();

        await $(SignupPage.firstName).setValue(data.user.firstName);
        await $(SignupPage.lastName).setValue(data.user.lastName);
        await $(SignupPage.email).setValue(data.user.email);
        await $(SignupPage.password).setValue(data.user.password);

        await $(SignupPage.registerBtn).click();

        const success = await $('.alert-success');
        await success.waitForDisplayed();

        const text = await success.getText();
        expect(text).to.contain('success');

    });

});