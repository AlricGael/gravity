# jumps left

```sig
gravity.jumpsLeft(mySprite)
```

Get how many jumps the sprite can still do before landing.

## Parameters

* **sprite**: the sprite to test

## Returns

* a [number](/types/number): the jumps left before landing.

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
gravity.setMaxJumps(mySprite, 3)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    gravity.jump(mySprite, 40)
})
game.onUpdate(function () {
    info.setScore(gravity.jumpsLeft(mySprite))
})
```

```package
gravity=github:AlricGael/gravity
```
