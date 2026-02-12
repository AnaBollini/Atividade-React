
const nome = "Ana Clara Bollini";

const dados = {
    cargo: "Estudande de Programação",
    idade: 17,
    email: 'ana.bollini@aluno.senai.br',
    cidade: "Bariri - SP"
}

const skills = ['HTML', 'CSS', 'JavaScript']
const linguagem = [
  {name: "Portugues"},
  {name: "Inglês"},
  {name: "Espanhol"}
]

const esperiencias = [
    {name: "Desenvolvedor Junior", tech: "Empresa A", status: "(1 anos)"},
    {name: "Desenvolvedor Front-End", tech: "Empresa B", status: "(6 meses)"},
]

const ProfileCard = () => {
  return (
    <div>
      <h1>{nome}</h1>
        <p><strong>Cargo:</strong> {dados.cargo}</p>
        <p><strong>Cidade:</strong> {dados.cidade}</p>
        <p><strong>E-mail:</strong> {dados.email}</p>

        <p>Daqui 4 anos você terá {dados.idade + 4} anos</p>


    <h3>Habilidades</h3>
    {skills.map((skill) => (
    <li key={skill}>{skill}</li>
    ))}

    <h3>Esperiências</h3>
    {esperiencias.map((esperiencias) => (
                <li key={esperiencias.name}>
                    {esperiencias.name} - {esperiencias.tech} - {(esperiencias.status)}</li>
            ))}


    <h3>Linguagens</h3>
      {linguagem.map((linguagem) => (
        <li key={linguagem}>
          {linguagem.name}</li>
    ))}
    </div>

    
  )
}

export default ProfileCard