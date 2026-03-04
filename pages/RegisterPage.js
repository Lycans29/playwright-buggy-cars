// pages/RegisterPage.js 
class RegisterPage {
    constructor(page) {
        this.page = page;
        // Localizadores de los elementos del formulario 
        this.usernameInput = page.locator('#username');
        this.firstNameInput = page.locator('#firstName');
        this.lastNameInput = page.locator('#lastName');
        this.passwordInput = page.locator('#password');
        this.confirmPassInput = page.locator('#confirmPassword');
        this.registerBtn = page.locator('button[type="submit"]', { hasText: 'Register' });
        this.successMsg = page.locator('.alert-success');
        this.errorMsg = page.locator('.alert-danger');
    }

    // Navegar a la página de registro 
    async goto() {
        await this.page.goto('/register');
    }

    // Llenar y enviar el formulario de registro
    async register(username, firstName, lastName, password) {
        await this.usernameInput.fill(username);
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.passwordInput.fill(password);
        await this.confirmPassInput.fill(password);
        await this.registerBtn.click();
    }

    // Obtener texto del mensaje de éxito 
    async getSuccessMessage() {
        return await this.successMsg.textContent();
    }

    // Obtener texto del mensaje de error 
    async getErrorMessage() {
        const error = this.page.getByText(/already/i);
        return await error.textContent();
    }

}
module.exports = { RegisterPage };