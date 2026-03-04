// tests/03-perfil.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProfilePage } = require('../pages/ProfilePage');
const testData = require('../utils/testData');

// Función helper: iniciar sesión antes de cada prueba 
async function loginBeforeTest(page) {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testData.user.login, testData.user.password);
    await page.waitForURL('**/');
}

test.describe('HU-2: Actualización de Perfil', () => {

    test('TC-08: Actualizar nombre y apellido exitosamente', async ({ page }) => {
        await loginBeforeTest(page);
        const profilePage = new ProfilePage(page);
        await profilePage.goto();
        await profilePage.updateProfile({
            firstName: testData.updatedUser.firstName,
            lastName: testData.updatedUser.lastName,
            phone: testData.updatedUser.phone,
        });

        await expect(profilePage.successMsg).toBeVisible();
        await expect(profilePage.successMsg).toHaveText(
            'The profile has been saved successful'
        );
    });

    test('TC-09: Error al dejar nombre vacío', async ({ page }) => {
        await loginBeforeTest(page);
        const profilePage = new ProfilePage(page);
        await profilePage.goto();

        // Borrar el nombre y guardar
        await profilePage.updateProfile({ firstName: '', lastName: 'García' }, false);

        await expect(profilePage.saveBtn).toBeDisabled();

        // Debe mostrar error
        await expect(profilePage.saveBtn).toBeDisabled();
        await expect(page.getByText('First Name is required')).toBeVisible();
    });

    test('TC-10: Actualizar dirección, teléfono y hobby', async ({ page }) => {
        await loginBeforeTest(page);
        const profilePage = new ProfilePage(page);
        await profilePage.goto();
        await profilePage.updateProfile(testData.updatedUser);
        
        await expect(profilePage.successMsg).toBeVisible();
        await expect(profilePage.successMsg).toHaveText(
            'The profile has been saved successful'
        );
    });
});