@auth @signup
Feature: Registro de Usuarios — Signup API
  Como visitante de la plataforma demoblaze.com
  Quiero poder registrar una cuenta nueva
  Para poder acceder a los servicios de la tienda

  Background:
    * url baseUrl
    * def password = encodeBase64('TestPass123!')

  @smoke @new-user
  Scenario: Crear un nuevo usuario al registrarse
    * def username = 'qa_new_' + java.lang.System.currentTimeMillis()
    * def reqBody  = { username: '#(username)', password: '#(password)' }

    * print '════════════════════════════════════════'
    * print '  REQUEST  POST /signup'
    * print '  Body    :', reqBody
    * print '════════════════════════════════════════'

    Given path '/signup'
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

  @smoke @duplicate-user
  Scenario: Intentar crear un usuario ya existente
    * def username = 'qa_dup_' + java.lang.System.currentTimeMillis()
    * def reqBody  = { username: '#(username)', password: '#(password)' }

    # ── Paso 1: primer registro exitoso ──────────────────────────────────────
    * print '════════════════════════════════════════'
    * print '  REQUEST  POST /signup  [INTENTO 1 - nuevo]'
    * print '  Body    :', reqBody
    * print '════════════════════════════════════════'

    Given path '/signup'
    And header Content-Type = 'application/json'
    And request reqBody
    When method POST

    * print '  RESPONSE Status:', responseStatus, '| Body:', response
    Then status 200

    # ── Paso 2: segundo registro del mismo usuario ────────────────────────────
    * print '════════════════════════════════════════'
    * print '  REQUEST  POST /signup  [INTENTO 2 - duplicado]'
    * print '  Body    :', reqBody
    * print '════════════════════════════════════════'

    Given path '/signup'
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
    And match response == { errorMessage: 'This user already exist.' }
