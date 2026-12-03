# do a somersault

```sig
gravity.somersault(mySprite)
```

Make a sprite do a somersault right now: one full turn on itself in 0.4 second. The somersault stops when the sprite lands, so it always lands on its feet.

## Parameters

* **sprite**: the sprite that turns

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
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    gravity.somersault(mySprite)
})
```

```package
gravity=github:AlricGael/gravity
```
