const { faker } = require('@faker-js/faker')

const BuyerFactory = {
  create: () => {
    const futureYear = faker.date.future({ years: 5 }).getFullYear()

    return {
      name:       faker.person.fullName(),
      country:    faker.location.country(),
      city:       faker.location.city(),
      creditCard: faker.finance.creditCardNumber('visa').replace(/\D/g, ''),
      month:      String(faker.number.int({ min: 1, max: 12 })).padStart(2, '0'),
      year:       String(futureYear),
    }
  },
}

module.exports = { BuyerFactory }
