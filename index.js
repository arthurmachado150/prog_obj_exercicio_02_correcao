// npm init -y
// npm install --save readline-sync

const Piramide = require('./models/Piramide')
const Prisma = require('./models/Prisma')
const rl = require('readline-sync')

let opcao = 0 // 0 => significa que o programa continua e 0 fim de programa

// O programa fica rodando enquanto diferente de 0
do{
    console.log(`============================================`)
    console.log(`1 - Cáculos do Prisma`)
    console.log(`2 - Cáculos da Piramide`)
    console.log(`============================================ \n`)

    opcao = Number(rl.question('Qual a sua escolha: '))
    console.log(``)

    switch (opcao) {
        case 1: 

        let lado = Number(rl.question('Dijite o valor do lado do prisma: '))
        console.log(lado)
        console.log(``)
        let altura = Number(rl.question('Dijite o valor da altura do prisma: '))
        console.log(``)
        console.log(altura)
        console.log(``)
        
        let prisma = new Prisma(lado, altura)
        
        let areaBase = prisma.areaBase()
        let areaLateral = prisma.areaLateral()
        let areaTotalPrisma = prisma.areaTotalPrisma()
        let volumePrisma = prisma.volumePrisma()
        
        console.log(`A área da base do prisma é: ${areaBase.toFixed(3)} m²`)
        console.log(``)
        console.log(`A área lateral do prisma é: ${areaLateral.toFixed(3)} m²`)
        console.log(``)
        console.log(`A área total do prisma é: ${areaTotalPrisma.toFixed(3)} m²`)
        console.log(``)
        console.log(`O volume do prisma é: ${volumePrisma.toFixed(3)} m³`)
        console.log(``)

        break
        case 2: 

        let aresta = Number(rl.question('Dijite o valor da aresta da piramide: '))
        console.log(aresta)
        console.log(``)
        let apotema = Number(rl.question('Dijite o valor do apotema da piramide: '))
        console.log(apotema)
        console.log(``)
        let alturaPir = Number(rl.question('Dijite o valor da altura da piramide: '))
        console.log(alturaPir)
        console.log(``)
        
        let piramide = new Piramide(aresta, apotema, alturaPir)
        
        let areaBasePir = piramide.areaBase()
        let areaLateralPir = piramide.areaLateral()
        let areaTotalPiramide = piramide.areaTotalPiramide()
        let volumePiramide = piramide.volumePiramide()
        
        console.log(`A área da base da pirâmide é: ${areaBasePir.toFixed(3)} m²`)
        console.log(``)
        console.log(`A área lateral da pirâmide é: ${areaLateralPir.toFixed(3)} m²`)
        console.log(``)
        console.log(`A área total da pirâmide é: ${areaTotalPiramide.toFixed(3)} m²`)
        console.log(``)
        console.log(`O volume da pirâmide é: ${volumePiramide.toFixed(3)} m³`)
        console.log(``)

        break
        // default:
        //     console.log(`Opção Inválida! Dijite novamente!`)
    }
}while(opcao !== 0)
    console.log(`Saindo do sistema ...`)