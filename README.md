# Keypad 4x4

![Zippzy com o teclado 4x4](https://raw.githubusercontent.com/MarceloSestrem/keypad/master/icon.png)

Extensão para usar um teclado de membrana 4x4 com o micro:bit, com blocos para ler teclas e para trabalhar com senha. Feita para funcionar com a placa Robotbit V2.

![Blocos de senha](https://raw.githubusercontent.com/MarceloSestrem/keypad/master/blocos.png)

## Usar como extensão

* abra [https://makecode.microbit.org/](https://makecode.microbit.org/)
* clique em **Novo Projeto**
* clique em **Extensões**, no menu de engrenagem
* procure por **https://github.com/marcelosestrem/keypad** e importe

## Ligação

As quatro linhas são saídas e as quatro colunas são entradas com pull-up interno. Não precisa de resistor.

| Linhas | Colunas |
|---|---|
| P0, P1, P2, P8 | P12, P13, P14, P15 |

Se as teclas saírem trocadas, use o bloco `inverter linhas e colunas` ou mude a ordem dos pinos no bloco de início.

## Exemplo 1: mostrar a tecla

Mostra no visor cada tecla pressionada.

```blocks
keypad4x4.init(DigitalPin.P0, DigitalPin.P1, DigitalPin.P2, DigitalPin.P8, DigitalPin.P12, DigitalPin.P13, DigitalPin.P14, DigitalPin.P15)
keypad4x4.onKeyPressed(function (key) {
    basic.showString(key)
})
```

## Exemplo 2: conferir a senha

Registra a senha 1234. Depois pede a senha e mostra se está correta.
Na hora de digitar, **#** confirma e **\*** apaga a última tecla. Cada tecla acende um LED.

```blocks
keypad4x4.init(DigitalPin.P0, DigitalPin.P1, DigitalPin.P2, DigitalPin.P8, DigitalPin.P12, DigitalPin.P13, DigitalPin.P14, DigitalPin.P15)
keypad4x4.registrarSenha("1234")
basic.forever(function () {
    keypad4x4.pedirSenha("Senha?")
    if (keypad4x4.senhaCorreta()) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
    basic.pause(1000)
})
```

## Exemplo 3: a pessoa cria a senha

Sem o texto, o bloco `registrar senha` espera a pessoa digitar a senha nova e apertar **#**. A senha some quando a placa desliga.

```blocks
keypad4x4.init(DigitalPin.P0, DigitalPin.P1, DigitalPin.P2, DigitalPin.P8, DigitalPin.P12, DigitalPin.P13, DigitalPin.P14, DigitalPin.P15)
basic.showString("R")
keypad4x4.registrarSenha()
basic.showIcon(IconNames.Yes)
```

## Blocos

| Bloco | O que faz |
|---|---|
| `iniciar keypad` | Define os pinos das linhas e das colunas |
| `quando tecla pressionada` | Roda os blocos de dentro a cada tecla |
| `tecla foi pressionada?` | Verdadeiro se uma tecla foi apertada agora |
| `tecla pressionada` | A tecla apertada agora, ou vazio |
| `última tecla` | A última tecla lida |
| `registrar senha` | Guarda a senha, digitada ou fixa |
| `pedir para digitar a senha` | Espera a pessoa digitar e apertar # |
| `a senha está correta?` | Compara a senha digitada com a registrada |
| `função de saída` | Roda os blocos de dentro a cada mudança no texto digitado |
| `valor digitado` | O texto digitado até agora |
| `limpar manualmente` | Apaga o texto digitado |
| `inverter linhas e colunas` | Troca as linhas pelas colunas |
| `definir layout` | Volta ao desenho padrão das teclas ou usa outro |

## Editar este projeto

* abra [https://makecode.microbit.org/](https://makecode.microbit.org/)
* clique em **Importar** e depois em **Importar URL**
* cole **https://github.com/marcelosestrem/keypad** e clique em importar

## Licença

MIT

#### Metadados (usados para pesquisa, renderização)

* for PXT/microbit

```package
keypad=github:MarceloSestrem/keypad
```

<script src="https://makecode.com/gh-pages-embed.js"></script><script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>
