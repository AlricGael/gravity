# on jump

```sig
gravity.onJump(function (sprite) { })
```

Run code each time a sprite jumps (from the ground, in mid-air or off a wall).

## Parameters

* **handler**: the code to run, with `sprite`, the sprite that jumped

## Example

```blocks
let mySprite = sprites.create(img`
    . 5 5 .
    5 5 5 5
    5 5 5 5
    . 5 5 .
`, SpriteKind.Player)
controller.moveSprite(mySprite, 80, 0)
gravity.enable(mySprite, 400)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    gravity.jump(mySprite, 40)
})
gravity.onJump(function (sprite) {
    sprite.say("hop", 300)
})
```

```package
gravity=github:AlricGael/gravity
```
