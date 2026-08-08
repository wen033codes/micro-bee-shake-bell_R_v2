radio.onReceivedNumber(function (receivedNumber) {
    r = receivedNumber
    if (r == 0) {
        Call = false
        music.stopAllSounds()
        basic.clearScreen()
    } else if (r == 5) {
        Call = true
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.LoopingInBackground)
    }
})
input.onButtonPressed(Button.A, function () {
    Call = false
    music.stopAllSounds()
    basic.clearScreen()
})
function _set (num: number) {
    cnt = num
    if (cnt >= 1) {
        cnt += -1
    } else {
        cnt = 9
    }
    return cnt
}
input.onButtonPressed(Button.AB, function () {
    Sound = _set(Sound)
    music.setVolume(Sound * 16)
    music.play(music.tonePlayable(523, music.beat(BeatFraction.Half)), music.PlaybackMode.InBackground)
    basic.showIcon(IconNames.EighthNote)
    basic.showNumber(Sound)
})
input.onButtonPressed(Button.B, function () {
    Call = false
    music.stopAllSounds()
    basic.clearScreen()
})
let cnt = 0
let Sound = 0
let r = 0
let Call = false
radio.setGroup(1)
Call = false
r = 0
let loop = 8
Sound = 8
music.setVolume(Sound * 16)
music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.InBackground)
for (let index = 0; index < 3; index++) {
    basic.showIcon(IconNames.SmallSquare)
    basic.showIcon(IconNames.Square)
}
basic.pause(2000)
basic.clearScreen()
basic.forever(function () {
    if (Call) {
        basic.showIcon(IconNames.SmallSquare)
        basic.showIcon(IconNames.Square)
    } else {
        basic.clearScreen()
    }
})
