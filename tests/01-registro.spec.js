// tests/01-registro.spec.js
const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { login, firstName, lastName, password } = require('../utils/testData').user;

test.describe('HU-1: Registro de Usuario', () => {

    test('TC-01: Registro exitoso con datos válidos', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.goto();
        await registerPage.register(login, firstName, lastName, password);

        // Verificar mensaje de éxito
        await expect(page.locator('.alert-success')).toBeVisible();
        const msg = await registerPage.getSuccessMessage();
        expect(msg).toContain('Registration');
    });

    test('TC-02: Registro falla con contraseña débil', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.goto();
        await registerPage.register('otrouser123', 'María', 'López', 'pass123');

        // Debe aparecer un mensaje de error
        await expect(
            page.getByText('InvalidPasswordException: Password did not conform with policy: Password not long enough')
        ).toBeVisible();
    });

    test('TC-03: Registro falla con usuario duplicado', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.goto();

        // Intentar registrar el mismo usuario ya creado
        await registerPage.register(login, firstName, lastName, password);

        // Debe indicar que el usuario ya existe
        const errorText = await registerPage.getErrorMessage();
        expect(errorText.toLowerCase()).toContain('already');
    });

    test('TC-04: Registro falla con campos vacíos', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.goto();

        // Intentar enviar sin completar campos 
        await expect(registerPage.registerBtn).toBeDisabled();
        
        // Deben aparecer mensajes de validación
        const errors = page.locator('.field-error, :invalid, [required]:placeholder-shown');
        await expect(errors.first()).toBeVisible();
    });

});
