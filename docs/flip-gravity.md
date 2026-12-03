# flip gravity

```sig
gravity.flipGravity(mySprite)
```

Flip the gravity of a sprite: it falls up to the ceiling, or down again. Its "ground" becomes the ceiling and it jumps downwards.

## Parameters

* **sprite**: the sprite whose gravity is flipped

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
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    gravity.flipGravity(mySprite)
})
```

```package
gravity=github:AlricGael/gravity
```
