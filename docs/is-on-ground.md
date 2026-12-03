# is on the ground

```sig
gravity.isOnGround(mySprite)
```

Check if a sprite stands on a wall tile, or on the bottom of the screen when there is no tilemap (on the ceiling when its gravity is flipped).

## Parameters

* **sprite**: the sprite to test

## Returns

* a [boolean](/types/boolean): `true` if the sprite is on the ground.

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
game.onUpdate(function () {
    if (gravity.isOnGround(mySprite)) {
        mySprite.say("")
    } else {
        mySprite.say("!")
    }
})
```

```package
gravity=github:AlricGael/gravity
```
