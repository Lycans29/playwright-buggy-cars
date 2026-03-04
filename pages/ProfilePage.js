// pages/ProfilePage.js 
class ProfilePage {
    constructor(page) {
        this.page = page;
        this.firstNameInput = page.locator('#firstName');
        this.lastNameInput = page.locator('#lastName');
        this.addressInput = page.locator('#address');
        this.phoneInput = page.locator('#phone');
        this.hobbyInput = page.locator('#hobby');
        this.saveBtn = page.locator('button[type="submit"]');
        this.successMsg = page.locator('.alert-success:visible');
        this.errorMsg = page.locator('.alert-danger');
        this.ProfiletBtn = page.getByRole('link', { name: 'Profile' });
    }
    async goto() {
        await this.ProfiletBtn.click()
    }
    async updateProfile(data, submit = true ) {
        await this.firstNameInput.clear();
        await this.firstNameInput.fill(data.firstName);
        await this.lastNameInput.clear();
        await this.lastNameInput.fill(data.lastName);
        if (data.address) {
            await this.addressInput.fill(data.address);
        }
        if (data.phone) {
            await this.phoneInput.fill(data.phone);
        }
        if (data.hobby) {
            await this.hobbyInput.selectOption({ label:data.hobby });
        }
        if (submit){
            await this.saveBtn.click();
        }
       
    }
}
module.exports = { ProfilePage };

