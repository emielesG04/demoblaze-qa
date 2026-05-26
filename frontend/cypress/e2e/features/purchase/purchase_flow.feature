@purchase @e2e
Feature: Flujo de Compra E2E — demoblaze.com
  Como cliente de la tienda demoblaze.com
  Quiero poder agregar productos al carrito y completar una compra
  Para adquirir artículos de tecnología en línea de forma segura

  Background:
    Given el cliente está en la página principal de la tienda

  @smoke @happy-path
  Scenario: Completar un flujo de compra con dos productos
    When agrega el producto "Samsung galaxy s6" al carrito
    And agrega el producto "Nokia lumia 1520" al carrito
    And navega al carrito de compras
    Then el carrito debe contener "Samsung galaxy s6"
    And el carrito debe contener "Nokia lumia 1520"
    When completa el formulario de compra
    And finaliza la compra
    Then debe ver el mensaje de confirmación de compra exitosa
