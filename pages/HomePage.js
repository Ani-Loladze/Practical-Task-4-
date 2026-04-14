class HomePage {

    async open() {
        await browser.url('https://practicesoftwaretesting.com/');
    }

    get searchInput() {
        return $('[data-test="search-query"]');
    }

    get firstProduct() {
        return $('.card');
    }

}

module.exports = new HomePage();