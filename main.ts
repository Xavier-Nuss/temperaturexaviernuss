let currentemperature = 0
basic.forever(function () {
    currentemperature = input.temperature()
    basic.showNumber(currentemperature)
    basic.pause(1000)
    basic.clearScreen()
})
