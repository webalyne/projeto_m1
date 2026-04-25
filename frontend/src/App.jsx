import { useState } from "react";
import api from "./services/api";
import "./App.css";

function App() {
  const [cicloAtual, setCicloAtual] = useState(null);
  const [form, setForm] = useState({
    dataInicio: "",
    duracaoFluxo: "",
    sintomas: []
  });

  // Maio 2026
  const diasMes = Array.from({ length: 31 }, (_, i) => i + 1);

  const salvarCiclo = () => {
    const novoCiclo = {
      dataInicio: form.dataInicio,
      duracaoFluxo: Number(form.duracaoFluxo),
      duracaoCiclo: 28,
      observacoes: form.sintomas.join(", ")
    };

    // Salva no backend
    api.post("/ciclos", novoCiclo);

    // Atualiza imediatamente no frontend
    setCicloAtual(novoCiclo);

    setForm({ dataInicio: "", duracaoFluxo: "", sintomas: [] });
  };

  let diasMenstruacao = [];
  let diasFertil = [];
  let diaOvulacao = null;

  if (cicloAtual) {
    const inicio = new Date(cicloAtual.dataInicio).getDate();
    const duracao = cicloAtual.duracaoFluxo;

    // Menstruação: início + duração do fluxo
    for (let i = inicio; i < inicio + duracao; i++) {
      diasMenstruacao.push(i);
    }

    // Ovulação: ~14 dias após início do ciclo
    diaOvulacao = inicio + 14;

    // Janela fértil: 5 dias antes até ovulação
    for (let i = diaOvulacao - 5; i <= diaOvulacao; i++) {
      diasFertil.push(i);
    }
  }

  const toggleSintoma = (sintoma) => {
    setForm(prev => ({
      ...prev,
      sintomas: prev.sintomas.includes(sintoma)
        ? prev.sintomas.filter(s => s !== sintoma)
        : [...prev.sintomas, sintoma]
    }));
  };

  return (
    <div className="app">

      <header>
        <h1>Olá, Alyne 👋</h1>
        <p>Que bom te ver por aqui! Como você está se sentindo hoje?</p>
      </header>

      <nav>
        <span className="active">Calendário</span>
        <span>Resumo do ciclo</span>
        <span>Meu ciclo</span>
        <span>Sintomas</span>
        <span>Análises</span>
        <span>Metas</span>
      </nav>

      <div className="grid">

        {/* CALENDÁRIO */}
        <section className="calendar">
          <h2>Maio 2026</h2>

          <div className="days">
            {diasMes.map(dia => {
              let classe = "day";
              if (diasMenstruacao.includes(dia)) classe += " menstruation";
              if (diasFertil.includes(dia)) classe += " fertile";
              if (dia === diaOvulacao) classe += " ovulation";

              return <div key={dia} className={classe}>{dia}</div>;
            })}
          </div>

          <div className="legend">
            <span>🔴 Menstruação</span>
            <span>🟢 Janela fértil</span>
            <span>⚪ Ovulação</span>
          </div>
        </section>

        {/* FORMULÁRIO */}
        <aside className="side">

          <div className="card">
            <h3>Registrar ciclo</h3>

            <input
              type="date"
              value={form.dataInicio}
              onChange={e => setForm({ ...form, dataInicio: e.target.value })}
            />

            <input
              type="number"
              placeholder="Duração do fluxo (dias)"
              value={form.duracaoFluxo}
              onChange={e => setForm({ ...form, duracaoFluxo: e.target.value })}
            />

            <div className="checkboxes">
              <label>
                <input
                  type="checkbox"
                  onChange={() => toggleSintoma("Cólica forte")}
                /> Cólica forte
              </label>

              <label>
                <input
                  type="checkbox"
                  onChange={() => toggleSintoma("Dor de cabeça")}
                /> Dor de cabeça
              </label>
            </div>

            <button onClick={salvarCiclo}>Salvar ciclo</button>
          </div>

          <div className="card tip">
            <h4>Dica do dia</h4>
            <p>
              Pequenas escolhas podem ter um grande impacto
              no seu bem-estar em cada fase do ciclo.
            </p>
          </div>

        </aside>
      </div>
    </div>
  );
}

export default App;