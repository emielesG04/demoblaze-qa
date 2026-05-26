class Actor {
  constructor(name) {
    this.name = name
  }

  attemptsTo(...tasks) {
    tasks.forEach((task) => task.performAs(this))
    return this
  }

  asks(question) {
    return question.answeredBy(this)
  }
}

module.exports = { Actor }
