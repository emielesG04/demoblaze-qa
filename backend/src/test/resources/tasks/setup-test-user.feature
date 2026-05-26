@ignore
Feature: Task — Crear Usuario de Prueba
  Feature reutilizable (task) para registrar un usuario antes de las pruebas de login.
  Se invoca con: * call read('classpath:tasks/setup-test-user.feature')
  Requiere variables de entrada: setupUsername, setupPassword (base64)

  Scenario: Registrar usuario para configuración de prueba
    Given url baseUrl
    And path '/signup'
    And header Content-Type = 'application/json'
    And request { username: '#(setupUsername)', password: '#(setupPassword)' }
    When method POST
    Then status 200
    # userCreated = true si el registro fue exitoso o el usuario ya existía
    * def userCreated = (response == null || response == '' || response == 'null' || response == 'User already exist.')
    * if (!userCreated) karate.fail('Setup fallido — respuesta inesperada: ' + response)
    * print 'Task completada — userCreated:', userCreated, '| usuario:', setupUsername
