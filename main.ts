/**
 * Simple gravity and jumping for sprites.
 */
//% color="#E67E22" icon="" block="Gravity"
//% groups='["Gravity", "Jump", "Walls", "Animation", "Events"]'
namespace gravity {

    // Per-sprite state, stored in sprite.data so that every sprite is independent.
    const MAX_JUMPS_KEY = "gravity_maxJumps"
    const JUMPS_USED_KEY = "gravity_jumpsUsed"
    const GROUNDED_KEY = "gravity_grounded"
    const GROUND_TIME_KEY = "gravity_groundTime"
    const BUFFER_TIME_KEY = "gravity_bufferTime"
    const BUFFER_HEIGHT_KEY = "gravity_bufferHeight"
    const MAX_FALL_KEY = "gravity_maxFall"
    const WALL_JUMP_KEY = "gravity_wallJump"
    const OWN_STAY_KEY = "gravity_stayInScreen"
    const SOMERSAULT_KEY = "gravity_somersault"
    const FLIP_START_KEY = "gravity_flipStart"
    const FLIP_SPIN_KEY = "gravity_flipSpin"
    const FLIP_BASE_KEY = "gravity_flipBase"
    const FLIP_HAD_BOX_KEY = "gravity_flipHadBox"

    // A jump is still allowed this long (ms) after walking off a ledge.
    const COYOTE_TIME = 100
    // A jump pressed this long (ms) before landing starts on landing.
    const JUMP_BUFFER_TIME = 120
    // Fall speed (px/s) while sliding along a wall.
    const WALL_SLIDE_SPEED = 40
    // Sideways speed (px/s) given by a wall jump.
    const WALL_PUSH_SPEED = 80
    // Duration (ms) of a somersault (one full turn).
    const SOMERSAULT_TIME = 400
    // "Long ago" timestamp, used when a time was never set.
    const NEVER = -1000000

    // Sprites updated every frame (landing, buffer, wall slide, max fall speed).
    let trackedSprites: Sprite[] = null
    let landHandlers: ((sprite: Sprite) => void)[] = []
    let jumpHandlers: ((sprite: Sprite) => void)[] = []

    function readNumber(sprite: Sprite, key: string, defl: number): number {
        const value = sprite.data[key]
        if (value === undefined || value === null) return defl
        return value
    }

    /** 1 when gravity pulls down, -1 when it is flipped (pulls up). */
    function direction(sprite: Sprite): number {
        return sprite.ay < 0 ? -1 : 1
    }

    function hasTilemap(): boolean {
        const tm = game.currentScene().tileMap
        return !!(tm && tm.enabled)
    }

    /** On the ground and not moving away from it (a jump that just started does not count). */
    function isGrounded(sprite: Sprite): boolean {
        return isOnGround(sprite) && sprite.vy * direction(sprite) >= 0
    }

    /** -1 if a wall touches the left side, 1 if it touches the right side, 0 otherwise. */
    function wallSide(sprite: Sprite): number {
        if (sprite.isHittingTile(CollisionDirection.Left)) return -1
        if (sprite.isHittingTile(CollisionDirection.Right)) return 1
        if (!hasTilemap()) {
            if (sprite.left <= scene.cameraProperty(CameraProperty.Left)) return -1
            if (sprite.right >= scene.cameraProperty(CameraProperty.Right)) return 1
        }
        return 0
    }

    /** Jumps already used since the last landing. */
    function jumpsUsed(sprite: Sprite): number {
        if (isGrounded(sprite)) return 0
        const used = readNumber(sprite, JUMPS_USED_KEY, 0)
        // Walked off a ledge without jumping: after the coyote time, the ground jump is lost.
        if (used == 0 && game.runtime() - readNumber(sprite, GROUND_TIME_KEY, NEVER) > COYOTE_TIME) {
            return 1
        }
        return used
    }

    function startSomersault(sprite: Sprite): void {
        if (readNumber(sprite, FLIP_START_KEY, NEVER) == NEVER) {
            // Remember the rotation before the somersault, to put it back afterwards.
            sprite.data[FLIP_HAD_BOX_KEY] = sprite._rotatedBBox ? 1 : 0
            sprite.data[FLIP_BASE_KEY] = sprite.rotationDegrees
        }
        // Turn forwards: clockwise when moving right, anticlockwise when moving left.
        sprite.data[FLIP_SPIN_KEY] = (sprite.vx < 0 ? -1 : 1) * direction(sprite)
        sprite.data[FLIP_START_KEY] = game.runtime()
        track(sprite)
    }

    function endSomersault(sprite: Sprite): void {
        sprite.data[FLIP_START_KEY] = NEVER
        if (readNumber(sprite, FLIP_HAD_BOX_KEY, 0)) {
            sprite.rotationDegrees = readNumber(sprite, FLIP_BASE_KEY, 0)
        } else {
            // The sprite was never rotated before: give it back its exact hitbox
            // (a rotated sprite keeps a hitbox the size of the whole image).
            sprite.rotationDegrees = 0
            sprite._rotatedBBox = undefined
            sprite.resetHitbox()
        }
    }

    function animateSomersault(sprite: Sprite, now: number): void {
        const start = readNumber(sprite, FLIP_START_KEY, NEVER)
        if (start == NEVER) return
        const progress = (now - start) / SOMERSAULT_TIME
        if (progress >= 1) {
            endSomersault(sprite)
        } else {
            sprite.rotationDegrees = readNumber(sprite, FLIP_BASE_KEY, 0)
                + readNumber(sprite, FLIP_SPIN_KEY, 1) * 360 * progress
        }
    }

    function launch(sprite: Sprite, height: number): void {
        // Speed needed to reach exactly this height: v = sqrt(2 * g * h)
        sprite.vy = -direction(sprite) * Math.sqrt(2 * Math.abs(sprite.ay) * height)
        sprite.data[BUFFER_TIME_KEY] = NEVER
        for (const handler of jumpHandlers) handler(sprite)
    }

    function update(): void {
        const now = game.runtime()
        const tilemap = hasTilemap()
        for (let i = trackedSprites.length - 1; i >= 0; i--) {
            const s = trackedSprites[i]
            if (s.flags & sprites.Flag.Destroyed) {
                trackedSprites.removeAt(i)
                continue
            }
            animateSomersault(s, now)
            if (s.ay == 0) continue
            // A tilemap was loaded after "give gravity": let the camera scroll freely.
            if (tilemap && readNumber(s, OWN_STAY_KEY, 0)) {
                s.setStayInScreen(false)
                s.data[OWN_STAY_KEY] = 0
            }
            const dir = direction(s)
            if (isGrounded(s)) {
                // The screen edge stops the sprite but not its speed: stop it here.
                if (!tilemap) s.vy = 0
                s.data[JUMPS_USED_KEY] = 0
                s.data[GROUND_TIME_KEY] = now
                if (!readNumber(s, GROUNDED_KEY, 0)) {
                    s.data[GROUNDED_KEY] = 1
                    // Land on the feet.
                    if (readNumber(s, FLIP_START_KEY, NEVER) != NEVER) endSomersault(s)
                    for (const handler of landHandlers) handler(s)
                }
                // Jump pressed just before landing.
                if (now - readNumber(s, BUFFER_TIME_KEY, NEVER) <= JUMP_BUFFER_TIME) {
                    jump(s, readNumber(s, BUFFER_HEIGHT_KEY, 40))
                }
            } else {
                s.data[GROUNDED_KEY] = 0
                if (readNumber(s, WALL_JUMP_KEY, 0) && wallSide(s) != 0
                    && s.vy * dir > WALL_SLIDE_SPEED) {
                    s.vy = dir * WALL_SLIDE_SPEED
                }
                const maxFall = readNumber(s, MAX_FALL_KEY, 0)
                if (maxFall > 0 && s.vy * dir > maxFall) {
                    s.vy = dir * maxFall
                }
            }
        }
    }

    function track(sprite: Sprite): void {
        if (!trackedSprites) {
            trackedSprites = []
            // Registered once for all sprites.
            game.onUpdate(update)
        }
        if (trackedSprites.indexOf(sprite) < 0) trackedSprites.push(sprite)
    }

    /**
     * Give gravity to a sprite: it falls until it lands on a wall tile,
     * or on the bottom of the screen when there is no tilemap.
     * @param sprite the sprite that falls
     * @param strength downward acceleration in pixels per second squared, eg: 400
     */
    //% blockId=gravity_enable
    //% block="give gravity to $sprite=variables_get(mySprite) strength $strength"
    //% strength.defl=400
    //% group="Gravity" weight=100
    //% help=github:AlricGael/gravity/docs/enable
    export function enable(sprite: Sprite, strength: number = 400): void {
        if (!sprite) return
        sprite.ay = strength
        if (!hasTilemap()) {
            // Without a tilemap, the bottom of the screen is the ground.
            sprite.setStayInScreen(true)
            sprite.data[OWN_STAY_KEY] = 1
        }
        track(sprite)
    }

    /**
     * Remove gravity from a sprite: it stops falling (useful for ladders, water...).
     * @param sprite the sprite that stops falling
     */
    //% blockId=gravity_disable
    //% block="remove gravity from $sprite=variables_get(mySprite)"
    //% group="Gravity" weight=95
    //% help=github:AlricGael/gravity/docs/disable
    export function disable(sprite: Sprite): void {
        if (!sprite) return
        sprite.ay = 0
        sprite.vy = 0
        if (readNumber(sprite, OWN_STAY_KEY, 0)) {
            sprite.setStayInScreen(false)
            sprite.data[OWN_STAY_KEY] = 0
        }
    }

    /**
     * Flip the gravity of a sprite: it falls up to the ceiling, or down again.
     * @param sprite the sprite whose gravity is flipped
     */
    //% blockId=gravity_flip
    //% block="flip gravity of $sprite=variables_get(mySprite)"
    //% group="Gravity" weight=94
    //% help=github:AlricGael/gravity/docs/flip-gravity
    export function flipGravity(sprite: Sprite): void {
        if (!sprite) return
        sprite.ay = -sprite.ay
        track(sprite)
    }

    /**
     * Limit how fast a sprite can fall, so that it does not go through thin walls.
     * Use 0 for no limit.
     * @param sprite the sprite that falls
     * @param speed maximum fall speed in pixels per second, eg: 200
     */
    //% blockId=gravity_set_max_fall_speed
    //% block="set max fall speed of $sprite=variables_get(mySprite) to $speed"
    //% speed.defl=200 speed.min=0
    //% group="Gravity" weight=93
    //% help=github:AlricGael/gravity/docs/set-max-fall-speed
    export function setMaxFallSpeed(sprite: Sprite, speed: number = 200): void {
        if (!sprite) return
        sprite.data[MAX_FALL_KEY] = Math.max(0, speed)
        track(sprite)
    }

    /**
     * True if the sprite stands on a wall tile, or on the bottom of the screen
     * when there is no tilemap (on the ceiling when its gravity is flipped).
     * @param sprite the sprite to test
     */
    //% blockId=gravity_is_on_ground
    //% block="$sprite=variables_get(mySprite) is on the ground"
    //% group="Gravity" weight=92
    //% help=github:AlricGael/gravity/docs/is-on-ground
    export function isOnGround(sprite: Sprite): boolean {
        if (!sprite) return false
        if (sprite.ay < 0) {
            return sprite.isHittingTile(CollisionDirection.Top)
                || (!hasTilemap() && sprite.top <= scene.cameraProperty(CameraProperty.Top))
        }
        return sprite.isHittingTile(CollisionDirection.Bottom)
            || (!hasTilemap() && sprite.bottom >= scene.cameraProperty(CameraProperty.Bottom))
    }

    /**
     * Make a sprite jump. By default it can only jump from the ground;
     * use "set max jumps" to allow jumps in mid-air (double jump...).
     * A jump pressed just before landing, or just after leaving a ledge, still works.
     * @param sprite the sprite that jumps
     * @param height jump height in pixels, eg: 40
     */
    //% blockId=gravity_jump
    //% block="make $sprite=variables_get(mySprite) jump $height pixels high"
    //% height.defl=40
    //% group="Jump" weight=90
    //% help=github:AlricGael/gravity/docs/jump
    export function jump(sprite: Sprite, height: number = 40): void {
        if (!sprite || sprite.ay == 0 || height <= 0) return
        track(sprite)
        if (!isGrounded(sprite) && readNumber(sprite, WALL_JUMP_KEY, 0)) {
            const side = wallSide(sprite)
            if (side != 0) {
                // Wall jump: push away from the wall; the air jumps are available again.
                sprite.data[JUMPS_USED_KEY] = 1
                sprite.vx = -side * WALL_PUSH_SPEED
                if (readNumber(sprite, SOMERSAULT_KEY, 0)) startSomersault(sprite)
                launch(sprite, height)
                return
            }
        }
        const used = jumpsUsed(sprite)
        if (used < readNumber(sprite, MAX_JUMPS_KEY, 1)) {
            sprite.data[JUMPS_USED_KEY] = used + 1
            // Mid-air jump (double jump...): somersault if it is turned on.
            if (used >= 1 && readNumber(sprite, SOMERSAULT_KEY, 0)) startSomersault(sprite)
            launch(sprite, height)
        } else {
            // No jump left: remember it, it will start on landing if it comes soon.
            sprite.data[BUFFER_TIME_KEY] = game.runtime()
            sprite.data[BUFFER_HEIGHT_KEY] = height
        }
    }

    /**
     * Cut the jump of a sprite short: put it in "on A button released"
     * so that a short press makes a small jump and a long press a big one.
     * @param sprite the sprite that jumps
     */
    //% blockId=gravity_cut_jump
    //% block="cut jump of $sprite=variables_get(mySprite)"
    //% group="Jump" weight=89
    //% help=github:AlricGael/gravity/docs/cut-jump
    export function cutJump(sprite: Sprite): void {
        if (!sprite) return
        sprite.data[BUFFER_TIME_KEY] = NEVER
        if (sprite.vy * direction(sprite) < 0) {
            sprite.vy = sprite.vy / 2
        }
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
    //% group="Jump" weight=88
    //% help=github:AlricGael/gravity/docs/set-max-jumps
    export function setMaxJumps(sprite: Sprite, count: number = 2): void {
        if (!sprite) return
        sprite.data[MAX_JUMPS_KEY] = Math.max(1, Math.floor(count))
        track(sprite)
    }

    /**
     * Number of jumps the sprite can still do before landing.
     * @param sprite the sprite to test
     */
    //% blockId=gravity_jumps_left
    //% block="jumps left of $sprite=variables_get(mySprite)"
    //% group="Jump" weight=87
    //% help=github:AlricGael/gravity/docs/jumps-left
    export function jumpsLeft(sprite: Sprite): number {
        if (!sprite || sprite.ay == 0) return 0
        return Math.max(0, readNumber(sprite, MAX_JUMPS_KEY, 1) - jumpsUsed(sprite))
    }

    /**
     * Let a sprite slide slowly down walls and jump off them.
     * The sprite must touch the wall (press towards it).
     * @param sprite the sprite that jumps
     * @param enabled true to allow wall jumps, eg: true
     */
    //% blockId=gravity_set_wall_jump
    //% block="set wall jump of $sprite=variables_get(mySprite) $enabled=toggleOnOff"
    //% enabled.defl=true
    //% group="Walls" weight=80
    //% help=github:AlricGael/gravity/docs/set-wall-jump
    export function setWallJump(sprite: Sprite, enabled: boolean = true): void {
        if (!sprite) return
        sprite.data[WALL_JUMP_KEY] = enabled ? 1 : 0
        track(sprite)
    }

    /**
     * Make a sprite do a somersault (one full turn on itself) on each mid-air jump
     * (double jump, triple jump...) and each wall jump.
     * @param sprite the sprite that jumps
     * @param enabled true to turn somersaults on, eg: true
     */
    //% blockId=gravity_set_somersault
    //% block="set somersault of $sprite=variables_get(mySprite) $enabled=toggleOnOff"
    //% enabled.defl=true
    //% group="Animation" weight=75
    //% help=github:AlricGael/gravity/docs/set-somersault
    export function setSomersault(sprite: Sprite, enabled: boolean = true): void {
        if (!sprite) return
        sprite.data[SOMERSAULT_KEY] = enabled ? 1 : 0
        track(sprite)
    }

    /**
     * Make a sprite do a somersault right now: one full turn on itself in 0.4 second.
     * It stops if the sprite lands, so that it always lands on its feet.
     * @param sprite the sprite that turns
     */
    //% blockId=gravity_somersault
    //% block="make $sprite=variables_get(mySprite) do a somersault"
    //% group="Animation" weight=74
    //% help=github:AlricGael/gravity/docs/somersault
    export function somersault(sprite: Sprite): void {
        if (!sprite) return
        startSomersault(sprite)
    }

    /**
     * Run code when a sprite with gravity lands on the ground.
     * @param handler code to run, with the sprite that landed
     */
    //% blockId=gravity_on_land
    //% block="on $sprite lands"
    //% draggableParameters="reporter"
    //% group="Events" weight=70
    //% help=github:AlricGael/gravity/docs/on-land
    export function onLand(handler: (sprite: Sprite) => void): void {
        if (!handler) return
        landHandlers.push(handler)
    }

    /**
     * Run code when a sprite jumps (from the ground, in mid-air or off a wall).
     * @param handler code to run, with the sprite that jumped
     */
    //% blockId=gravity_on_jump
    //% block="on $sprite jumps"
    //% draggableParameters="reporter"
    //% group="Events" weight=69
    //% help=github:AlricGael/gravity/docs/on-jump
    export function onJump(handler: (sprite: Sprite) => void): void {
        if (!handler) return
        jumpHandlers.push(handler)
    }
}
