//create class 
exports.LoginPage = class LoginPage {

    //constructor use page object

    constructor(page) {

        this.page = page

        this.username_textbox = page.getByLabel('Username')
        this.password_textbox = page.getByLabel('Password')
        this.Login_button = page.getByRole('button', { name: 'Login' })
    }

    //fuction
    async gotoPageURL(){
    await this.page.goto('https://the-internet.herokuapp.com/login');
    }
    //fuction
    async loginCredential(username,password) {
        await this.username_textbox.fill(username)
        await this.password_textbox.fill(password)
        await this.Login_button.click();
    
    }

}








    //     //constuctor
    //     constructor(page) {
    //         this.page = page
    //         this.username_textbox = page.getByLabel('Username')
    //         this.password_textbox = page.getByLabel('Password')
    //         this.login_button = page.getByRole('button', { name: 'Login' })
    //     }

    //     async gotoLoginPage(){
    //         await this.page.goto('https://the-internet.herokuapp.com/login');
    //     }
    //     // method
    //     //hardcode-> (username,password) 
    //     async Login() {
    //         await this.username_textbox.fill('')
    //         await this.password_textbox.fill('')
    //         await this.login_button.click()
    //     }
    // }

