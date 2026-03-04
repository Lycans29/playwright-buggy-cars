// tests/04-votacion.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { CarPage } = require('../pages/CarPage');
const testData = require('../utils/testData');
test.describe('HU-3: Votación por Autos', () => {
    test('TC-11: Usuario autenticado puede votar', async ({ page }) => {
        // Login
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(testData.user.login, testData.user.password);
        await expect(page.getByText('Hi,')).toBeVisible();

        // Navegar a un auto
        const carPage = new CarPage(page);
        await carPage.gotoFirstCar();

        // Votar y verificar
        await expect(carPage.voteBtn).toBeVisible();
        await carPage.vote();
        await expect(
            page.getByText('Thank you for your vote!')
        ).toBeVisible({ timeout: 10000 });
    });
    test('TC-12: Usuario no autenticado no puede votar', async ({ page }) => {
        // Sin login, navegar a un auto 
        const carPage = new CarPage(page);
        await carPage.gotoFirstCar();
        // El botón Vote NO debe estar visible
        const voteVisible = await carPage.voteBtn.isVisible().catch(() => false);
        expect(voteVisible).toBeFalsy();
    });
    test('TC-13: No se puede votar dos veces por el mismo auto', async ({ page }) => {
        // Login
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(testData.user.login, testData.user.password);
        // Navegar al mismo auto donde ya se votó 
        const carPage = new CarPage(page);
        await carPage.gotoFirstCar();
        // El botón de voto debe estar deshabilitado o ausente 
        const canVote = await carPage.canVote();
        // Si está visible, intentar votar de nuevo debe mostrar error 
        if (canVote) {
            await carPage.vote();
            await expect(page.locator('.alert-danger, .alert-warning'))
                .toBeVisible();
        }
    });
    test('TC-14: Votar con comentario', async ({ page }) => {
        // Este test requiere un auto sin votar aún
        // Puedes usar un usuario diferente o un auto específico 
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(testData.user.login, testData.user.password);
        const carPage = new CarPage(page);
        // Navegar a un auto específico (busca uno diferente en el catálogo) 
        await page.goto('/');
        await page.locator('.car-item a, .card a').nth(1).click();
        if (await carPage.canVote()) {
            await carPage.vote('Excelente automóvil, muy elegante y rápido.');
            await expect(page.locator('.alert-success')).toBeVisible();
        }
    });
});