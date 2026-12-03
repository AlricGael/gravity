# Gravity

Simple gravity and jumping for sprites in MakeCode Arcade.
*Gravité et saut simples pour les sprites dans MakeCode Arcade (blocs traduits en français).*

## Use as an extension

This repository can be added as an **extension** in MakeCode Arcade:

* open [https://arcade.makecode.com/](https://arcade.makecode.com/)
* click on **New Project**
* click on **Extensions** under the gearwheel menu
* search for the URL of this repository and import

## Blocks

### Give gravity

```sig
gravity.enable(mySprite, 400)
```

Gives gravity to a sprite: it falls until it lands on a wall tile or on the bottom of the screen.

* **sprite**: the sprite that falls
* **strength**: downward acceleration in pixels per second squared (default `400`)

### Jump

```sig
gravity.jump(mySprite, 40)
```

Makes the sprite jump. By default it can only jump from the ground (no infinite jumps in mid-air);
use **Set max jumps** to allow double or triple jumps.
The height is in pixels: the sprite rises exactly that high, whatever the gravity strength.

* **sprite**: the sprite that jumps
* **height**: jump height in pixels (default `40`)

### Set max jumps

```sig
gravity.setMaxJumps(mySprite, 2)
```

Sets how many jumps the sprite can chain before landing again: `1` = from the ground only (default),
`2` = double jump, `3` = triple jump... The counter resets when the sprite lands.
If the sprite walks off a ledge without jumping, the ground jump counts as used.
Each sprite has its own setting.

* **sprite**: the sprite that jumps
* **count**: total number of jumps before landing (default `2`)

### Is on the ground

```sig
gravity.isOnGround(mySprite)
```

Returns `true` if the sprite stands on a wall tile or on the bottom of the screen.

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

## En français

| Bloc | Rôle |
|---|---|
| `donner la gravité à monSprite force 400` | le sprite tombe jusqu'au sol (mur du décor ou bas de l'écran) |
| `faire sauter monSprite de 40 pixels` | saute exactement de cette hauteur ; par défaut seulement depuis le sol |
| `régler le nombre de sauts de monSprite à 2` | autorise un double saut (3 = triple saut...) ; le compteur repart à zéro à l'atterrissage |
| `monSprite est au sol` | vrai s'il est posé |

## License

MIT

## Supported targets

* for PXT/arcade

<script src="https://makecode.com/gh-pages-embed.js"></script><script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>
