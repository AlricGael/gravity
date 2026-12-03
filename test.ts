// Test file: only runs inside the extension project, never in games that import it.
let mySprite = sprites.create(img`
    . . 5 5 5 5 . .
    . 5 5 5 5 5 5 .
    5 5 f 5 5 f 5 5
    5 5 5 5 5 5 5 5
    5 5 5 5 5 5 5 5
    5 5 f 5 5 f 5 5
    . 5 5 f f 5 5 .
    . . 5 5 5 5 . .
`, SpriteKind.Player)
controller.moveSprite(mySprite, 80, 0)
gravity.enable(mySprite, 400)
// Double jump: one jump from the ground + one in mid-air.
gravity.setMaxJumps(mySprite, 2)

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    gravity.jump(mySprite, 40)
})

game.onUpdate(function () {
    if (gravity.isOnGround(mySprite)) {
        mySprite.say("")
    } else {
        mySprite.say("!")
    }
})
