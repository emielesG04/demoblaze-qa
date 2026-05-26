@auth @login
Feature: Autenticación de Usuarios — Login API
  Como usuario registrado en demoblaze.com
  Quiero iniciar sesión con mis credenciales
  Para acceder a mi cuenta de forma segura

  Background:
    * url baseUrl
    * def username        = 'qa_login_' + java.lang.System.currentTimeMillis()
    * def correctPassword = encodeBase64('LoginPass456!')
    * def setupBody       = { username: '#(username)', password: '#(correctPassword)' }

    # ── Precondición: crear el usuario de prueba ──────────────────────────────
    * print '════════════════════════════════════════'
    * print '  [SETUP]  POST /signup'
    * print '  Body    :', setupBody
    * print '════════════════════════════════════════'

    Given path '/signup'
    And header Content-Type = 'application/json'
    And request setupBody
    When method POST

    * print '  [SETUP]  RESPONSE Status:', responseStatus, '| Body:', response
    Then status 200

  @smoke @login-success
  Scenario: Iniciar sesión con usuario y contraseña correcta
    * def reqBody = { username: '#(username)', password: '#(correctPassword)' }

    * print '════════════════════════════════════════'
    * print '  REQUEST  POST /login'
    * print '  Body    :', reqBody
    * print '════════════════════════════════════════'

    Given path '/login'
    And header Content-Type = 'application/json'
    And request reqBody
    When method POST

    * print '════════════════════════════════════════'
    * print '  RESPONSE'
    * print '  Status  :', responseStatus
    * print '  Body    :', response
    * print '  Time    :', responseTime, 'ms'
    * print '════════════════════════════════════════'

    Then status 200
    # La API retorna un string con formato: "Auth_token: <valor>"
    And match response contains 'Auth_token:'
    * def authToken = response

  @smoke @login-failure
  Scenario: Iniciar sesión con usuario y contraseña incorrecta
    * def wrongPassword = encodeBase64('WrongPass999!')
    * def reqBody       = { username: '#(username)', password: '#(wrongPassword)' }

    * print '════════════════════════════════════════'
    * print '  REQUEST  POST /login  [contraseña incorrecta]'
    * print '  Body    :', reqBody
    * print '════════════════════════════════════════'

    Given path '/login'
    And header Content-Type = 'application/json'
    And request reqBody
    When method POST

    * print '════════════════════════════════════════'
    * print '  RESPONSE'
    * print '  Status  :', responseStatus
    * print '  Body    :', response
    * print '  Time    :', responseTime, 'ms'
    * print '════════════════════════════════════════'

    Then status 200
    # La API retorna un objeto JSON con el mensaje de error
    And match response == { errorMessage: 'Wrong password.' }
