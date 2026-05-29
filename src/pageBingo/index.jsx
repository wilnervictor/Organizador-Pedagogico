import { useState } from "react";
import { Link } from "react-router-dom";
import Titulo from "../Componetes/Titulo";
import Hr from "../Componetes/Hr";
import Botao from "../Componetes/Botao";

const COLUNAS = ["B", "I", "N", "G", "O"];

const PageBingo = () => {
  const [sorteados, setSorteados] = useState(() => {
    const salvo = localStorage.getItem("bingo_sorteados");
    return salvo ? JSON.parse(salvo) : [];
  });
  const [ultimo, setUltimo] = useState(() => {
    const salvo = localStorage.getItem("bingo_ultimo");
    return salvo ? Number(salvo) : null;
  });

  const todos = Array.from({ length: 75 }, (_, i) => i + 1);
  const restantes = todos.filter((n) => !sorteados.includes(n));

  function letraColuna(n) {
    if (n <= 15) return "B";
    if (n <= 30) return "I";
    if (n <= 45) return "N";
    if (n <= 60) return "G";
    return "O";
  }

  function sortear() {
    if (restantes.length === 0) return;
    const numero = restantes[Math.floor(Math.random() * restantes.length)];
    const novaLista = [...sorteados, numero];
    setSorteados(novaLista);
    setUltimo(numero);
    localStorage.setItem("bingo_sorteados", JSON.stringify(novaLista));
    localStorage.setItem("bingo_ultimo", numero);
  }

  function reiniciar() {
    setSorteados([]);
    setUltimo(null);
    localStorage.removeItem("bingo_sorteados");
    localStorage.removeItem("bingo_ultimo");
  }

  return (
    <main className="w-full min-h-screen flex flex-col items-center py-8 px-4">
      <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-2xl flex flex-col gap-4 mb-9">
        <Titulo valor="Bingo" />
        <Hr />

        <div className="flex flex-col items-center gap-2">
          {ultimo ? (
            <>
              <span className="text-brand-blue text-xl font-black">{letraColuna(ultimo)}</span>
              <div className="bg-brand-yellow rounded-full w-24 h-24 flex items-center justify-center text-5xl font-black text-white shadow-md">
                {ultimo}
              </div>
            </>
          ) : (
            <div className="bg-brand-bg rounded-full w-24 h-24 flex items-center justify-center text-brand-blue text-2xl font-black">
              ?
            </div>
          )}
          <span className="text-sm text-gray-400">{sorteados.length} de 75 sorteados</span>
        </div>

        <div className="flex justify-center gap-4">
          <Botao valor="Sortear" onClick={sortear} />
          <Botao valor="Reiniciar" onClick={reiniciar} />
        </div>

        <Link to="/" className="text-brand-blue text-sm text-center hover:underline">← Voltar ao início</Link>

        <Hr />

        <table className="w-full text-center border-collapse">
          <thead>
            <tr>
              {COLUNAS.map((c) => (
                <th key={c} className="bg-brand-blue text-white py-2 text-lg font-black">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 15 }, (_, row) => (
              <tr key={row}>
                {COLUNAS.map((_, col) => {
                  const num = col * 15 + row + 1;
                  const marcado = sorteados.includes(num);
                  const ehUltimo = num === ultimo;
                  return (
                    <td
                      key={col}
                      className={`py-2 text-base font-bold border border-sky-100 transition-all
                        ${ehUltimo ? "bg-brand-yellow text-white scale-110 rounded-lg" : marcado ? "bg-brand-blue text-white" : "text-brand-blue"}`}
                    >
                      {num}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default PageBingo;
