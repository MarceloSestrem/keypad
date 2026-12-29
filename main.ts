//% color=#0fbc11 icon="\uf11c" block="Keypad 4x4"
namespace keypad4x4 {

    let rows: DigitalPin[] = []
    let cols: DigitalPin[] = []

    let keys = [
        ["D", "C", "B", "A"],
        ["#", "9", "6", "3"],
        ["0", "8", "5", "2"],
        ["*", "7", "4", "1"]
    ]

    let lastKey = ""
    let ouvintes: ((key: string) => void)[] = []
    let lendo = false
    let varrendo = false
    let digitandoSenha = false
    let senhaRegistrada = ""
    let senhaDigitada = ""

    //% block="iniciar keypad linhas %r1 %r2 %r3 %r4 colunas %c1 %c2 %c3 %c4"
    export function init(
        r1: DigitalPin, r2: DigitalPin, r3: DigitalPin, r4: DigitalPin,
        c1: DigitalPin, c2: DigitalPin, c3: DigitalPin, c4: DigitalPin
    ): void {

        rows = [r1, r2, r3, r4]
        cols = [c1, c2, c3, c4]
        prepararPinos()
    }

    // linhas são saídas em nível alto; colunas são entradas com pull-up
    function prepararPinos(): void {
        for (let r of rows) {
            pins.digitalWritePin(r, 1)
        }

        for (let c of cols) {
            pins.setPull(c, PinPullMode.PullUp)
        }
    }

    //% block="inverter linhas e colunas"
    export function invertPins(): void {
        let temp = rows
        rows = cols
        cols = temp
        // depois da troca, quem era saída vira entrada
        prepararPinos()
    }

    //% block="definir layout padrão"
    export function defaultLayout(): void {
        keys = [
            ["D", "C", "B", "A"],
            ["#", "9", "6", "3"],
            ["0", "8", "5", "2"],
            ["*", "7", "4", "1"]
        ]
    }

    //% block="definir layout personalizado %k"
    export function setLayout(k: string[][]): void {
        keys = k
    }

    // só um programa por vez pode mexer nos pinos do teclado
    function scanKey(): string {
        if (varrendo || rows.length < 4 || cols.length < 4) {
            return ""
        }
        varrendo = true
        let tecla = lerPinos()
        varrendo = false
        return tecla
    }

    function lerPinos(): string {

        for (let i = 0; i < 4; i++) {

            pins.digitalWritePin(rows[i], 0)

            for (let j = 0; j < 4; j++) {

                if (pins.digitalReadPin(cols[j]) == 0) {

                    basic.pause(150)

                    while (pins.digitalReadPin(cols[j]) == 0) {
                        // a pausa deixa o resto do programa rodar com a tecla segurada
                        basic.pause(10)
                    }

                    pins.digitalWritePin(rows[i], 1)
                    return keys[i][j]
                }
            }

            pins.digitalWritePin(rows[i], 1)
        }

        return ""
    }

    //% block="tecla pressionada"
    export function readKey(): string {
        return scanKey()
    }

    //% block="tecla foi pressionada?"
    export function keyPressed(): boolean {
        let k = scanKey()
        if (k != "") {
            lastKey = k
            return true
        }
        return false
    }

    //% block="última tecla"
    export function lastKeyPressed(): string {
        return lastKey
    }

    // EVENTO (nível profissional 🔥)
    //% block="quando tecla pressionada"
    export function onKeyPressed(handler: (key: string) => void) {

        ouvintes.push(handler)

        // um laço só lê o teclado e avisa todos os blocos "quando tecla pressionada"
        if (lendo) {
            return
        }
        lendo = true

        control.inBackground(function () {
            while (true) {
                // enquanto a senha é digitada, as teclas vão só para a senha
                if (!digitandoSenha) {
                    let k = scanKey()
                    if (k != "") {
                        lastKey = k
                        for (let avisar of ouvintes) {
                            avisar(k)
                        }
                    }
                }
                basic.pause(50)
            }
        })
    }

    // SENHA

    // espera a pessoa digitar: # confirma e * apaga a última tecla
    // cada tecla digitada acende um LED, como os asteriscos de um campo de senha
    function lerSenha(): string {
        while (digitandoSenha) {
            basic.pause(50)
        }
        digitandoSenha = true
        let digitada = ""
        basic.clearScreen()
        while (true) {
            let k = scanKey()
            if (k == "#") {
                if (digitada.length > 0) {
                    break
                }
            } else if (k == "*") {
                if (digitada.length > 0) {
                    digitada = digitada.substr(0, digitada.length - 1)
                    led.unplot(digitada.length % 5, Math.idiv(digitada.length, 5))
                }
            } else if (k != "") {
                led.plot(digitada.length % 5, Math.idiv(digitada.length, 5))
                digitada += k
            }
            basic.pause(20)
        }
        basic.clearScreen()
        digitandoSenha = false
        return digitada
    }

    /**
     * Registra a senha. Sem texto, espera a pessoa digitar no teclado e apertar #.
     * @param senha senha fixa, opcional
     */
    //% block="registrar senha || fixa %senha"
    //% expandableArgumentMode="toggle"
    export function registrarSenha(senha?: string): void {
        if (senha) {
            senhaRegistrada = senha
        } else {
            senhaRegistrada = lerSenha()
        }
        senhaDigitada = ""
    }

    /**
     * Abre o campo de senha: espera a pessoa digitar no teclado e apertar #.
     * @param mensagem texto que passa no visor antes, opcional
     */
    //% block="pedir para digitar a senha || com a mensagem %mensagem"
    //% expandableArgumentMode="toggle"
    export function pedirSenha(mensagem?: string): void {
        senhaDigitada = ""
        if (mensagem) {
            basic.showString(mensagem)
        }
        senhaDigitada = lerSenha()
    }

    /**
     * Diz se a última senha pedida é igual à registrada.
     */
    //% block="a senha está correta?"
    export function senhaCorreta(): boolean {
        return senhaRegistrada != "" && senhaDigitada == senhaRegistrada
    }

    let texto = ""
    let handler: (t: string) => void = null
    let saidaIniciada = false

    // iniciar com função de saída
    //% block="função de saída"
    export function iniciar(saida: (t: string) => void): void {
        texto = ""
        handler = saida

        if (saidaIniciada) {
            return
        }
        saidaIniciada = true

        keypad4x4.onKeyPressed(function (tecla: string) {

            if (tecla == "*") {
                if (texto.length > 0) {
                    texto = texto.substr(0, texto.length - 1)
                }

            } else if (tecla == "#") {
                // confirmação opcional (não faz nada por enquanto)

            } else {
                texto += tecla
            }

            if (handler) {
                handler(texto)
            }
        })
    }

    // limpar manualmente
    //% block="limpar manualmente"
    export function limpar(): void {
        texto = ""
        if (handler) {
            handler(texto)
        }
    }

    // obter valor digitado
    //% block="valor digitado"
    export function valor(): string {
        return texto
    }
}

