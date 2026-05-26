const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor')

const { Buyer }            = require('../../screenplay/actors/Buyer')
const { BuyerFactory }     = require('../../screenplay/factories/BuyerFactory')
const { Navigate }         = require('../../screenplay/interactions/Navigate')
const { AddProductToCart } = require('../../screenplay/tasks/AddProductToCart')
const { ViewCart }         = require('../../screenplay/tasks/ViewCart')
const { FillPurchaseForm } = require('../../screenplay/tasks/FillPurchaseForm')
const { CompletePurchase } = require('../../screenplay/tasks/CompletePurchase')
const { TheCart }          = require('../../screenplay/questions/TheCart')
const { TheConfirmation }  = require('../../screenplay/questions/TheConfirmation')

// El actor y sus datos persisten entre pasos del mismo escenario
let buyer
let buyerData

// ── Background ────────────────────────────────────────────────────────────────

Given('el cliente está en la página principal de la tienda', () => {
  buyer     = Buyer()
  buyerData = BuyerFactory.create()
  cy.log(`Comprador: ${buyerData.name} | País: ${buyerData.country} | Ciudad: ${buyerData.city}`)
  buyer.attemptsTo(Navigate.toHomePage())
})

// ── When ──────────────────────────────────────────────────────────────────────

When('agrega el producto {string} al carrito', (productName) => {
  buyer.attemptsTo(AddProductToCart.named(productName))
})

When('navega al carrito de compras', () => {
  buyer.attemptsTo(ViewCart)
})

When('completa el formulario de compra', () => {
  buyer.attemptsTo(FillPurchaseForm.withData(buyerData))
})

When('finaliza la compra', () => {
  buyer.attemptsTo(CompletePurchase)
})

// ── Then ──────────────────────────────────────────────────────────────────────

Then('el carrito debe contener {string}', (productName) => {
  buyer.asks(TheCart.containsProduct(productName))
})

Then('debe ver el mensaje de confirmación de compra exitosa', () => {
  buyer.asks(TheConfirmation.showsSuccessMessage())
})
