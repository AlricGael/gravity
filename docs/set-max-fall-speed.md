# set max fall speed

```sig
gravity.setMaxFallSpeed(mySprite, 200)
```

Limit how fast a sprite can fall, so that it does not go through thin walls after a long fall. `0` means no limit (default).

## Parameters

* **sprite**: the sprite that falls
* **speed**: maximum fall speed in pixels per second, eg: `200`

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
gravity.setMaxFallSpeed(mySprite, 200)
```

```package
gravity=github:AlricGael/gravity
```
