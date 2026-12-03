// Test file: only runs inside the extension project, never in games that import it.
// Two sprites with different settings show that each sprite is independent.

// Player 1 (yellow): double jump with somersault, wall jump, short/long jump, max fall speed.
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
mySprite.x = 40
controller.moveSprite(mySprite, 80, 0)
gravity.enable(mySprite, 400)
gravity.setMaxJumps(mySprite, 2)
gravity.setWallJump(mySprite, true)
gravity.setSomersault(mySprite, true)
gravity.setMaxFallSpeed(mySprite, 200)

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    gravity.jump(mySprite, 40)
})
controller.A.onEvent(ControllerButtonEvent.Released, function () {
    gravity.cutJump(mySprite)
})

// Player 2 (blue): one ground jump only, gravity flipped with the down button.
let otherSprite = sprites.create(img`
    . . 8 8 8 8 . .
    . 8 8 8 8 8 8 .
    8 8 f 8 8 f 8 8
    8 8 8 8 8 8 8 8
    8 8 8 8 8 8 8 8
    8 8 f 8 8 f 8 8
    . 8 8 f f 8 8 .
    . . 8 8 8 8 . .
`, SpriteKind.Player)
otherSprite.x = 120
gravity.enable(otherSprite, 300)

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    gravity.jump(otherSprite, 30)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    gravity.flipGravity(otherSprite)
    // Manual somersault while its gravity flips.
    gravity.somersault(otherSprite)
})

// Events and reporters.
gravity.onJump(function (sprite) {
    sprite.say("hop", 300)
})
gravity.onLand(function (sprite) {
    sprite.startEffect(effects.ashes, 100)
})
game.onUpdate(function () {
    // Player 1 score = jumps left; player 2 score = 1 when it stands on its ground.
    info.setScore(gravity.jumpsLeft(mySprite))
    info.player2.setScore(gravity.isOnGround(otherSprite) ? 1 : 0)
})
