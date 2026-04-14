const { assert } = require('chai');
const HomePage = require('../pages/HomePage');

describe('Search product', () => {

    it('User searches for Pliers', async () => {

        await HomePage.open();
        await HomePage.searchInput.setValue('Pliers');
        await browser.keys('Enter');

        const title = await $('h3').getText();
        assert.include(title, 'Pliers');

    });

});