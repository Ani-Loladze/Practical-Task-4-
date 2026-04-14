const { expect, assert, should } = require('chai');

should();

describe('Discogs Assertions Demo', () => {

    it('Assert interface example', async () => {
        await browser.url('https://www.discogs.com/');
        const title = await browser.getTitle();

        assert.include(title, 'Discogs');
    });

    it('Expect interface example', async () => {
        await browser.url('https://www.discogs.com/');
        const title = await browser.getTitle();

        expect(title).to.contain('Discogs');
    });

    it('Should interface example', async () => {
        await browser.url('https://www.discogs.com/');
        const title = await browser.getTitle();

        title.should.contain('Discogs');
    });

});