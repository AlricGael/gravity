# set max jumps

```sig
gravity.setMaxJumps(mySprite, 2)
```

Set how many jumps a sprite can chain before landing again: `1` = from the ground only (default), `2` = double jump, `3` = triple jump... The counter resets when the sprite lands. If the sprite walks off a ledge without jumping, the ground jump counts as used.

## Parameters

* **sprite**: the sprite that jumps
* **count**: total number of jumps before landing, eg: `2`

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
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    gravity.jump(mySprite, 40)
})
```

```package
gravity=github:AlricGael/gravity
```
