# give gravity

```sig
gravity.enable(mySprite, 400)
```

Give gravity to a sprite: it falls until it lands on a wall tile. When there is no tilemap, the bottom of the screen is the ground and the sprite stays in the screen; with a tilemap, the camera can scroll freely.

## Parameters

* **sprite**: the sprite that falls
* **strength**: downward acceleration in pixels per second squared, eg: `400`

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
```

```package
gravity=github:AlricGael/gravity
```
