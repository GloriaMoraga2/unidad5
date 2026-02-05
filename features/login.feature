@login-practica

Feature: Funcionalidades de Login 
 Como usuario del sistema
 Quiero poder iniciar sesion en el sitio
 Para acceder a las Funcionalidades protegidas


 Background:
    Given que el usuario esta en la pagina del login

    Scenario: Login exitoso con credenciales validas 
        When el usuario ingresa el nombre de usuario "tomsmith"
        And el usuario ingresa la contraseña "SuperSecretPassword!"
        And click en el boton login
        Then deberia ver el mensaje "You logged into a secure area!"


    Scenario: Login faliido con credenciales invalidas 
      When ingresa usuario no valido y presiona el botón "Login"
        Then debe permanecer en la página de login
       And debe ver mensaje de error de credenciales inválidas


    Scenario: Login fallido con alguna credencial vacia
       When ingresa usuario "pepito2" y clave "" y presiona el botón "Login"
       Then debe permanecer en la página de login
       And debe ver mensaje de error de credenciales inválidas



