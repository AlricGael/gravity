# set somersault

```sig
gravity.setSomersault(mySprite, true)
```

Make a sprite do a somersault (one full turn on itself) on each mid-air jump (double jump, triple jump...) and each wall jump. It turns forwards: clockwise when moving right, anticlockwise when moving left. The somersault stops when the sprite lands, so it always lands on its feet.

## Parameters

* **sprite**: the sprite that jumps
* **enabled**: `true` to turn somersaults on, `false` to turn them off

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
gravity.setMaxJumps(mySprite, 2)
gravity.setSomersault(mySprite, true)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    gravity.jump(mySprite, 40)
})
```

```package
gravity=github:AlricGael/gravity
```
