main.ts
Foram encontrados conflitos de mesclagem. Resolva-os antes de vincular as alterações.

@@ -17,6 +17,7 @@
    let varrendo = false
    let digitandoSenha = false
    let senhaRegistrada = ""
    let senhaDigitada = ""
    //% block="iniciar keypad linhas %r1 %r2 %r3 %r4 colunas %c1 %c2 %c3 %c4"
    export function init(
@@ -155,25 +156,32 @@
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
            } else {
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
@@ -190,17 +198,31 @@
        } else {
            senhaRegistrada = lerSenha()
        }
        senhaDigitada = ""
    }
    /**
     * Espera a pessoa digitar a senha e apertar #. Diz se é igual à registrada.
     * Abre o campo de senha: espera a pessoa digitar no teclado e apertar #.
     * @param mensagem texto que passa no visor antes, opcional
     */
    //% block="senha digitada está certa?"
    export function senhaCerta(): boolean {
        let digitada = lerSenha()
        return senhaRegistrada != "" && digitada == senhaRegistrada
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
@@ -250,4 +272,11 @@
    export function valor(): string {
        return texto
    }
Conflitos de mesclagem
Mudanças do GitHub conflitam com mudanças locais.
+ <<<<<<< alterações locais
}
+ =======
}
+ >>>>>>> mudanças remotas (puxadas do Github)
Histórico
