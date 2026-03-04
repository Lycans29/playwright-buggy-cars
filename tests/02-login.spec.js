// tests/02-login.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const testData = require('../utils/testData');

test.describe('HU-4: Inicio de Sesión', () => {

    test('TC-05: Login exitoso con credenciales válidas', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(testData.user.login, testData.user.password);

        // El nombre del usuario debe aparecer en la barra de navegación 
        await expect(
            page.getByText(`Hi, ${testData.user.firstName}`)
        ).toBeVisible();
    });

    test('TC-06: Login falla con contraseña incorrecta', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(testData.user.login, 'ContraseñaWrong!');

        // Mensaje de error visible
        await expect(
            page.getByText('Invalid username/password')
        ).toBeVisible();

        // Usuario NO está en la navbar
        await expect(
            page.getByText(`Hi, ${testData.user.firstName}`)
        ).not.toBeVisible();
    });

    test('TC-07: Logout exitoso', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        // Primero hacemos login
        await loginPage.login(testData.user.login, testData.user.password);

        await expect(
            page.getByText(`Hi, ${testData.user.firstName}`)
        ).toBeVisible();

        // Luego logout
        await loginPage.logout();

        // La navbar ya no debe mostrar el nombre 
        await expect(
            page.getByText(`Hi, ${testData.user.firstName}`)
        ).not.toBeVisible();
    });
    
}); 