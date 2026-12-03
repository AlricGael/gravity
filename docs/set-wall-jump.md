# set wall jump

```sig
gravity.setWallJump(mySprite, true)
```

Let a sprite slide slowly down walls and jump off them. The sprite must touch the wall in mid-air (press towards it). A wall jump pushes the sprite away from the wall and gives back its air jumps. Without a tilemap, the screen edges are the walls.

## Parameters

* **sprite**: the sprite that jumps
* **enabled**: `true` to allow wall jumps, `false` to stop them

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
gravity.setWallJump(mySprite, true)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    gravity.jump(mySprite, 40)
})
```

```package
gravity=github:AlricGael/gravity
```
