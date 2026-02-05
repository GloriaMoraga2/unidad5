const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('que el usuario esta en la pagina del login', async function () {
    await this.page.goto('/login');
    await expect(this.page).toHaveURL(/.*\/login/);
});

When('el usuario ingresa el nombre de usuario "tomsmith"', async function () {
    await this.page.locator('#username').fill('tomsmith');
});

When('el usuario ingresa la contraseña "SuperSecretPassword!"', async function () {
    await this.page.locator('#password').fill('SuperSecretPassword!');
});

When('click en el boton login', async function () {
    await this.page.getByRole('button', { name: 'Login' }).click();
});

Then('deberia ver el mensaje "You logged into a secure area!"', async function () {
    await expect(this.page.locator('#flash')).toContainText("You logged into a secure area!");
});


When ('ingresa usuario no valido y presiona el botón "Login"', async function () {
    await this.page.locator('#username').fill('tomsmith2');
    await this.page.locator('#password').fill('SuperSecretPassword!');
    await this.page.getByRole('button', { name: 'Login' }).click();
    
});

Then('debe permanecer en la página de login', async function () {
   await expect(this.page).toHaveURL(/.*\/login/);
});

Then('debe ver mensaje de error de credenciales inválidas', async function () {
    const mensajeError = this.page.locator('#flash');
    await expect(mensajeError).toBeVisible();
    await expect(mensajeError).toContainText('Your username is invalid');
});


When('ingresa usuario "pepito2" y clave "" y presiona el botón "Login"', async function () {
    await this.page.locator('#username').fill('pepito2');
    await this.page.locator('#password').fill('');
    await this.page.getByRole('button', { name: 'Login' }).click();
    
});


