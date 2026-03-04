// pages/LoginPage.js 
class LoginPage {
    constructor(page) {
        this.page = page;
        // Localizadores del formulario de login 
        this.loginInput = page.locator('[name="login"]');
        this.passwordInput = page.locator('[name="password"]');
        this.loginBtn = page.locator('button[type="submit"]', { hasText: 'Login' });
        this.userGreeting = page.locator('.nav-link');
        this.logoutBtn = page.getByRole('link', { name: 'Logout' });
        this.errorMsg = page.locator('.alert-danger');
    }
    async goto() {
        await this.page.goto('/');
    }
    // Ejecutar inicio de sesión 
    async login(username, password) {
        await this.loginInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginBtn.click();
    }
    // Verificar que el usuario está autenticado 
    async isLoggedIn(username) {
        return await this.userGreeting.getByText(username).isVisible();
    }
    // Cerrar sesión 
    async logout() {
        await this.logoutBtn.click();
    }
}
module.exports = { LoginPage };
