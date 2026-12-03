//% color="#E67E22" icon="\uf062" block="Gravité"
namespace gravite {

    //% block="donner la gravité à $sprite=variables_get(monPerso) force $force"
    //% force.defl=400
    export function activer(sprite: Sprite, force: number = 400) {
        sprite.ay = force              // accélération vers le bas, en px/s²
        sprite.setStayInScreen(true)   // sans décor, le sol = le bas de l'écran
    }

    //% block="$sprite=variables_get(monPerso) est au sol"
    export function estAuSol(sprite: Sprite): boolean {
        return sprite.isHittingTile(CollisionDirection.Bottom)
            || sprite.bottom >= scene.screenHeight()
    }

    //% block="faire sauter $sprite=variables_get(monPerso) de $hauteur pixels"
    //% hauteur.defl=40
    export function sauter(sprite: Sprite, hauteur: number = 40) {
        if (estAuSol(sprite)) {
            // vitesse pour atteindre exactement la hauteur voulue : v = √(2·g·h)
            sprite.vy = -Math.sqrt(2 * sprite.ay * hauteur)
        }
    }
}
