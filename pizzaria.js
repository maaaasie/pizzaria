nome=prompt("Bem vindo! Qual seu nome?")
var tamanho
    tamanho=parseInt(prompt("Qual tamanho deseja? Indique pelo número. Temos: 1 - Pequena (30,00) / 2 - Média (45,00) / 3 - Grande (60,00) / 4 - Família (80,00)"))
    switch(tamanho)
    {
        case 1:{
            precotamanho = 30
            break
        }
        case 2:{
            precotamanho = 45
            break
        }
        case 3:{
            precotamanho = 60
            break
        }
        case 4:{
            precotamanho = 80
            break
        }
        default:
            {
            alert("Opção Inválida")
            break
        }
    }

var acrescimo
    acrescimo=parseInt(prompt("Qual sabor gostaria? Indique pelo número. Temos: 1 - Muçarela (0,00 de acréscimo) / 2 - Calabresa (0,00 de acréscimo) / 3 - Frango com catupiry (5,00 de acréscimo) / 4 - Portuguesa (8,00 de acréscimo)"))
    switch(acrescimo)
    {
        case 1:{
            precoacrescimo = 0
            break
        }
        case 2:{
            precoacrescimo = 0
            break
        }
        case 3:{
            precoacrescimo = 5
            break
        }
        case 4:{
            precoacrescimo = 8
            break
        }
        default:
            {
            alert("Opção Inválida")
            break
        }
    }

var total = precotamanho + precoacrescimo

var borda = confirm("Deseja borda recheada (10,00)?")
    if(borda == true){
        total2 = total + 10
    }
    else{
        total2 = total + 0
    }

var refri = confirm("Deseja refrigerante (8,00)?")
    if(refri == true){
        total3 = total2 + 8
    }
    else{
        total3 = total2 + 0
    }

var receber = parseInt(prompt("Deseja: 1 - Retirar no estabelecimento ou 2 - Entrega em domicílio (7,00)?"))
    switch(receber)
    {
        case 1:{
            total4 = total3 + 0
            break
        }
        case 2:{
            total4 = total3 + 7
            var endereco = prompt("Qual seu endereço?")
            break
        }
        default:
            {
            alert("Opção Inválida")
            break
        }
    }

var pagamento
    pagamento=parseInt(prompt("Qual forma de pagamento deseja? Indique pelo número. Temos: 1 - PIX (10% de desconto) / 2 - Dinheiro (5% de desconto) / 3 - Cartão de débito (sem alteração) / 4 - Cartão de crédito (3% de acréscimo"))
    switch(pagamento)
    {
        case 1:{
            precopagamento = total4 - (total4 * 0.1);
            break
        }
        case 2:{
            precopagamento = total4 - (total4 * 0.05)
            break
        }
        case 3:{
            precopagamento = total4;
            break
        }
        case 4:{
            precopagamento = total4 + (total4 * 0.03)
            break
        }
        default:
            {
            alert("Opção Inválida")
            break
        }
    }

var confirmar = confirm ("Cliente: "+nome+"; Tamanho: "+tamanho+"; Sabor: "+acrescimo+"; Borda recheada: "+borda+"; Refrigerante: "+refri+"; Recebimento: "+receber+"; Endereço: "+endereco+"; Pagamento: "+pagamento+"; Subtotal: "+total4+"; Desconto: "+pagamento+"; Total: "+precopagamento+"; Deseja confirmar o pedido? ")
    if(confirmar==true){
        alert("Pedido confirmado.")
    }
    else{
        alert("Pedido cancelado.")
    }