// pages/CarPage.js 
class CarPage {
    constructor(page) {
        this.page = page;
        this.voteBtn = page.locator('button.vote-button, button:has-text("Vote")');
        this.commentInput = page.locator('textarea#comment, input#comment');
        this.voteCount = page.locator('.vote-count, .total-votes');
        this.successMsg = page.locator('.alert-success');
    }
    // Navegar al primer auto del catálogo 
    async gotoFirstCar() {
        await this.page.goto('/');
        // Click en el primer auto disponible
        // Ir al primer make disponible
        await this.page.locator('a[href^="/make/"]').first().click();

        // Esperar que la tabla esté visible
        await this.page.locator('tbody tr').first().waitFor();

        // Ir al segundo disponible
        // Click en Reventón (segundo modelo)
        await this.page.getByRole('link', { name: 'Murciélago', exact: true }).click();
    }
    // Obtener el número actual de votos 
    async getVoteCount() {
        const text = await this.voteCount.textContent();
        return parseInt(text.match(/\d+/)[0]);
    }
    // Votar con comentario opcional 
    async vote(comment = '') {
        if (comment) {
            await this.commentInput.fill(comment);
        }
        await this.voteBtn.click();
    }
    // Verificar si el botón de voto está disponible 
    async canVote() {
        return await this.voteBtn.isVisible();
    }
}
module.exports = { CarPage }