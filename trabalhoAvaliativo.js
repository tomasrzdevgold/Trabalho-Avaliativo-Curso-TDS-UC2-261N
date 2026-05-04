let usuarios = []

let nome = "João"
let idade = 25
let cidade = "Porto Alegre"
let hobbies = ["música", "jogos"]

function criarUsuario(nome, idade, cidade, hobbies) {
    let usuario = [nome,idade,cidade,hobbies]
    return usuario
}


function formatarHobbies(hobbies) {      
    return hobbies.join(", ")
}


function gerarDescricao(usuario) {
    return `${usuario[0]} tem ${usuario[1]} anos, mora em ${usuario[2]} e gosta de: ${formatarHobbies(hobbies)}.`
}


function adicionarUsuario(usuarios, usuario){
    usuarios.push(usuario)
    return usuarios
}


function gerarRelatorio(usuarios) {
 return `Total de usuários: ${usuarios.length}`
}


console.log(criarUsuario(nome, idade, cidade, hobbies))

console.log(formatarHobbies(hobbies))

console.log (gerarDescricao(criarUsuario(nome, idade, cidade, hobbies)))

console.log(adicionarUsuario(usuarios,criarUsuario(nome, idade, cidade, hobbies)))

console.log(gerarRelatorio(usuarios))

