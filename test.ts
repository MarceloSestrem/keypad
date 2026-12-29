// Testes da extensão. Não entram no projeto de quem usa a extensão.
// Como rodar: abra este projeto no MakeCode e inicie o simulador.
// Resultado esperado: aparece o ícone de certo. Se um teste falhar, o programa para com erro.

keypad4x4.init(
    DigitalPin.P0, DigitalPin.P1, DigitalPin.P2, DigitalPin.P8,
    DigitalPin.P12, DigitalPin.P13, DigitalPin.P14, DigitalPin.P15
)
keypad4x4.defaultLayout()

// sem senha registrada, nada está correto
control.assert(!keypad4x4.senhaCorreta(), "sem senha registrada")

// senha registrada, mas ainda não digitada
keypad4x4.registrarSenha("1234")
control.assert(!keypad4x4.senhaCorreta(), "senha ainda não digitada")

// o texto digitado começa vazio
keypad4x4.limpar()
control.assert(keypad4x4.valor() == "", "texto deveria estar vazio")
control.assert(keypad4x4.lastKeyPressed() == "", "última tecla deveria estar vazia")

basic.showIcon(IconNames.Yes)
