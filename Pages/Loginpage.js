class Loginpage{
    constructor(page){
        this.page = page;
        this.url = 'https://main.d1s43aa0i3lxpw.amplifyapp.com/login/'
        this.usernameInput = this.page.locator('#username');
        this.passwordInput= this.page.locator('#password');
        this.loginInput = this.page.locator('button[type="submit"]');
        this.dashboardURL = 'https://iata-double-entry.trabill.biz/';
        this.errorMsg = page.getByText(/incorrect username or password/i);
    }

    async navigateUrl(){
        await this.page.goto(this.url);
    }
    async Login(username,password){
        await this.usernameInput.click();
        await this.usernameInput.fill(username);
        await this.passwordInput.click();
        await this.passwordInput.fill(password);
        await this.loginInput.click();
     } 
//     async isErrorVisible() {
//     return this.errorMsg;
//   }
}
module.exports = Loginpage;