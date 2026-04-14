class SignupPage {

    async open() {
        await browser.url('https://practicesoftwaretesting.com/auth/register');
    }

    get firstName() { return '#first_name'; }
    get lastName() { return '#last_name'; }
    get email() { return '#email'; }
    get password() { return '#password'; }
    get registerBtn() { return 'button[type="submit"]'; }

}

module.exports = new SignupPage();