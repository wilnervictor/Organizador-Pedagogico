import Card from "./Componetes/Card"

function App() {
  

  return (
    <>
      <Card
      planejamento="Planejamento de Aula"
      percentual="Percentual de faltas"
      bingo="Bingo"
      valor="Sistema de ajuda aos monitores"
      toLink="/planejamento"
      to="/percentua"
      toBingo="/bingo"
      />
    </>
  )
}

export default App
