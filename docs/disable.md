# remove gravity

```sig
gravity.disable(mySprite)
```

Remove gravity from a sprite: it stops falling and can no longer jump. Useful for ladders, water or cutscenes. Use **give gravity** again to bring it back.

## Parameters

* **sprite**: the sprite that stops falling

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
    gravity.disable(mySprite)
})
```

```package
gravity=github:AlricGael/gravity
```
