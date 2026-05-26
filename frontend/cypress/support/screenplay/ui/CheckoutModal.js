const CheckoutModal = {
  modal:          '#orderModal',
  nameInput:      '#name',
  countryInput:   '#country',
  cityInput:      '#city',
  cardInput:      '#card',
  monthInput:     '#month',
  yearInput:      '#year',
  purchaseButton: '#orderModal button.btn-primary',

  // SweetAlert de confirmación de compra
  successAlert:   '.sweet-alert',
  successTitle:   '.sweet-alert h2',
  successDetails: '.sweet-alert p.lead',
  confirmButton:  '.sweet-alert .confirm',
}

module.exports = { CheckoutModal }
