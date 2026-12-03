# Gravity

Simple gravity and jumping for sprites in MakeCode Arcade: double jump, wall jump,
short/long jumps, somersaults, flipped gravity, landing and jumping events.
*Gravité et saut simples pour les sprites dans MakeCode Arcade (blocs traduits en français).*

## Use as an extension

This repository can be added as an **extension** in MakeCode Arcade:

* open [https://arcade.makecode.com/](https://arcade.makecode.com/)
* click on **New Project**
* click on **Extensions** under the gearwheel menu
* search for the URL of this repository and import

## Blocks

Each block has its own help page in [docs/](docs/) (right-click on a block → **Help**).

### Gravity

#### Give gravity

```sig
gravity.enable(mySprite, 400)
```

Gives gravity to a sprite: it falls until it lands on a wall tile.
When there is no tilemap, the bottom of the screen is the ground and the sprite stays in the screen;
with a tilemap, the camera can scroll freely.

* **sprite**: the sprite that falls
* **strength**: downward acceleration in pixels per second squared (default `400`)

#### Remove gravity

```sig
gravity.disable(mySprite)
```

The sprite stops falling and can no longer jump. Useful for ladders, water or cutscenes.
Use **give gravity** again to bring it back.

#### Flip gravity

```sig
gravity.flipGravity(mySprite)
```

The sprite falls up to the ceiling (or down again). Its "ground" becomes the ceiling and it jumps downwards.

#### Set max fall speed

```sig
gravity.setMaxFallSpeed(mySprite, 200)
```

Limits how fast the sprite falls (in pixels per second), so that it does not go through thin walls
after a long fall. `0` = no limit (default).

#### Is on the ground

```sig
gravity.isOnGround(mySprite)
```

Returns `true` if the sprite stands on a wall tile, or on the bottom of the screen when there is no tilemap
(on the ceiling when its gravity is flipped).

### Jump

#### Jump

```sig
gravity.jump(mySprite, 40)
```

Makes the sprite jump. By default it can only jump from the ground (no infinite jumps in mid-air);
use **set max jumps** to allow double or triple jumps.
The height is in pixels: the sprite rises exactly that high, whatever the gravity strength.

To make the game feel better, two small tolerances are built in:

* a jump pressed up to 0.1 s after walking off a ledge still counts as a ground jump;
* a jump pressed up to 0.12 s before landing starts as soon as the sprite lands.

* **sprite**: the sprite that jumps
* **height**: jump height in pixels (default `40`)

#### Cut jump

```sig
gravity.cutJump(mySprite)
```

Halves the upward speed of a jump. Put it in **on A button released**: a short press makes a small jump,
a long press a full jump.

#### Set max jumps

```sig
gravity.setMaxJumps(mySprite, 2)
```

Sets how many jumps the sprite can chain before landing again: `1` = from the ground only (default),
`2` = double jump, `3` = triple jump... The counter resets when the sprite lands.
If the sprite walks off a ledge without jumping, the ground jump counts as used.
Each sprite has its own setting.

* **sprite**: the sprite that jumps
* **count**: total number of jumps before landing (default `2`)

#### Jumps left

```sig
gravity.jumpsLeft(mySprite)
```

Returns how many jumps the sprite can still do before landing (to show a counter, for example).

### Walls

#### Set wall jump

```sig
gravity.setWallJump(mySprite, true)
```

When the sprite touches a wall in mid-air (press towards the wall), it slides down slowly
and can jump off the wall. A wall jump pushes the sprite away from the wall and gives back its air jumps.
Without a tilemap, the screen edges are the walls.

### Animation

#### Set somersault

```sig
gravity.setSomersault(mySprite, true)
```

The sprite does a somersault (one full turn on itself) on each mid-air jump (double jump, triple jump...)
and each wall jump. It turns forwards: clockwise when moving right, anticlockwise when moving left.

#### Do a somersault

```sig
gravity.somersault(mySprite)
```

The sprite does a somersault right now, in 0.4 second. The somersault stops when the sprite lands,
so it always lands on its feet.

### Events

#### On land

```sig
gravity.onLand(function (sprite) { })
```

Runs code when a sprite with gravity lands on the ground. `sprite` is the sprite that landed.

#### On jump

```sig
gravity.onJump(function (sprite) { })
```

Runs code each time a sprite jumps (from the ground, in mid-air or off a wall).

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
gravity.setWallJump(mySprite, true)
gravity.setSomersault(mySprite, true)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    gravity.jump(mySprite, 40)
})
controller.A.onEvent(ControllerButtonEvent.Released, function () {
    gravity.cutJump(mySprite)
})
gravity.onLand(function (sprite) {
    sprite.startEffect(effects.ashes, 100)
})
```

## En français

| Bloc | Rôle |
|---|---|
| `donner la gravité à monSprite force 400` | le sprite tombe jusqu'au sol (mur du décor, ou bas de l'écran sans tilemap) |
| `retirer la gravité de monSprite` | il arrête de tomber (échelle, eau...) |
| `inverser la gravité de monSprite` | il tombe vers le plafond, ou à nouveau vers le bas |
| `régler la vitesse de chute max de monSprite à 200` | limite la vitesse de chute (0 = pas de limite) |
| `monSprite est au sol` | vrai s'il est posé |
| `faire sauter monSprite de 40 pixels` | saute exactement de cette hauteur ; par défaut seulement depuis le sol |
| `écourter le saut de monSprite` | dans « quand A est relâché » : appui court = petit saut |
| `régler le nombre de sauts de monSprite à 2` | autorise un double saut (3 = triple saut...) ; le compteur repart à zéro à l'atterrissage |
| `sauts restants de monSprite` | nombre de sauts encore possibles avant d'atterrir |
| `saut contre les murs de monSprite activé` | glisse lentement le long des murs et peut sauter en s'appuyant dessus |
| `salto de monSprite activé` | fait un salto à chaque saut en l'air et contre un mur |
| `faire faire un salto à monSprite` | fait un salto tout de suite (0,4 s) |
| `quand sprite atterrit` | exécute du code à chaque atterrissage |
| `quand sprite saute` | exécute du code à chaque saut |

## License

MIT

## Supported targets

* for PXT/arcade

<script src="https://makecode.com/gh-pages-embed.js"></script><script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>
