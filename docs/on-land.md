# on land

```sig
gravity.onLand(function (sprite) { })
```

Run code when a sprite with gravity lands on the ground.

## Parameters

* **handler**: the code to run, with `sprite`, the sprite that landed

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
gravity.onLand(function (sprite) {
    sprite.startEffect(effects.ashes, 100)
})
```

```package
gravity=github:AlricGael/gravity
```
