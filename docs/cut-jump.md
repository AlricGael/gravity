# cut jump

```sig
gravity.cutJump(mySprite)
```

Cut the jump of a sprite short by halving its upward speed. Put it in **on A button released**: a short press makes a small jump, a long press a full jump.

## Parameters

* **sprite**: the sprite that jumps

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
controller.A.onEvent(ControllerButtonEvent.Released, function () {
    gravity.cutJump(mySprite)
})
```

```package
gravity=github:AlricGael/gravity
```
