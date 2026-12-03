/**
 * Simple gravity and jumping for sprites.
 */
//% color="#E67E22" icon="" block="Gravity"
namespace gravity {

    const MAX_JUMPS_KEY = "gravity_maxJumps"
    const JUMPS_USED_KEY = "gravity_jumpsUsed"

    // Sprites whose jump counter is reset when they land.
    let trackedSprites: Sprite[] = null

    function readNumber(sprite: Sprite, key: string, defl: number): number {
        const value = sprite.data[key]
        if (value === undefined || value === null) return defl
        return value
    }

    function track(sprite: Sprite): void {
        if (!trackedSprites) {
            trackedSprites = []
            // Registered once: resets the jump counter of every sprite that lands.
            game.onUpdate(function () {
                for (let i = trackedSprites.length - 1; i >= 0; i--) {
                    const s = trackedSprites[i]
                    if (s.flags & sprites.Flag.Destroyed) {
                        trackedSprites.removeAt(i)
                    } else if (isOnGround(s) && s.vy >= 0) {
                        s.data[JUMPS_USED_KEY] = 0
                    }
                }
            })
        }
        if (trackedSprites.indexOf(sprite) < 0) trackedSprites.push(sprite)
    }

    /**
     * Give gravity to a sprite: it falls until it lands on a wall tile
     * or on the bottom of the screen.
     * @param sprite the sprite that falls
     * @param strength downward acceleration in pixels per second squared, eg: 400
     */
    //% blockId=gravity_enable
    //% block="give gravity to $sprite=variables_get(mySprite) strength $strength"
    //% strength.defl=400
    //% weight=100
    export function enable(sprite: Sprite, strength: number = 400): void {
        if (!sprite) return
        sprite.ay = strength
        // Without a tilemap, the bottom of the screen is the ground.
        sprite.setStayInScreen(true)
        track(sprite)
    }

    /**
     * Make a sprite jump. By default it can only jump from the ground;
     * use "set max jumps" to allow jumps in mid-air (double jump...).
     * @param sprite the sprite that jumps
     * @param height jump height in pixels, eg: 40
     */
    //% blockId=gravity_jump
    //% block="make $sprite=variables_get(mySprite) jump $height pixels high"
    //% height.defl=40
    //% weight=90
    export function jump(sprite: Sprite, height: number = 40): void {
        if (!sprite || sprite.ay <= 0 || height <= 0) return
        track(sprite)
        const onGround = isOnGround(sprite)
        let used = readNumber(sprite, JUMPS_USED_KEY, 0)
        if (onGround && sprite.vy >= 0) {
            // Standing on the ground: all jumps are available again.
            used = 0
        } else if (!onGround && used == 0) {
            // Walked off a ledge without jumping: the ground jump is lost.
            used = 1
        }
        if (used < readNumber(sprite, MAX_JUMPS_KEY, 1)) {
            // Speed needed to reach exactly this height: v = sqrt(2 * g * h)
            sprite.vy = -Math.sqrt(2 * sprite.ay * height)
            used++
        }
        sprite.data[JUMPS_USED_KEY] = used
    }

    /**
     * Set how many jumps a sprite can chain before landing again:
     * 1 = jump from the ground only (default), 2 = double jump, 3 = triple jump...
     * @param sprite the sprite that jumps
     * @param count total number of jumps before landing, eg: 2
     */
    //% blockId=gravity_set_max_jumps
    //% block="set max jumps of $sprite=variables_get(mySprite) to $count"
    //% count.defl=2 count.min=1
    //% weight=85
    export function setMaxJumps(sprite: Sprite, count: number = 2): void {
        if (!sprite) return
        sprite.data[MAX_JUMPS_KEY] = Math.max(1, Math.floor(count))
        track(sprite)
    }

    /**
     * True if the sprite stands on a wall tile or on the bottom of the screen.
     * @param sprite the sprite to test
     */
    //% blockId=gravity_is_on_ground
    //% block="$sprite=variables_get(mySprite) is on the ground"
    //% weight=80
    export function isOnGround(sprite: Sprite): boolean {
        if (!sprite) return false
        return sprite.isHittingTile(CollisionDirection.Bottom)
            || sprite.bottom >= scene.cameraProperty(CameraProperty.Bottom)
    }
}
