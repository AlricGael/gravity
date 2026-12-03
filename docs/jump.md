# jump

```sig
gravity.jump(mySprite, 40)
```

Make a sprite jump exactly `height` pixels high, whatever the gravity strength. By default it can only jump from the ground; use **set max jumps** to allow jumps in mid-air.

Two small tolerances make the game feel better: a jump pressed up to 0.1 s after walking off a ledge still counts as a ground jump, and a jump pressed up to 0.12 s before landing starts as soon as the sprite lands.

## Parameters

* **sprite**: the sprite that jumps
* **height**: jump height in pixels, eg: `40`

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
