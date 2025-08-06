import React, { useEffect, useState } from 'react';
import './style.css';

function App() {
  const [dados, setDados] = useState(null);
  const [comodoSelecionado, setComodoSelecionado] = useState("");

  useEffect(() => {
    fetch('/dadosResidencia.json')
      .then((res) => res.json())
      .then((data) => setDados(data));
  }, []);

  const handleChange = (comodoKey, dispositivoId, campo, valor) => {
    const novosDados = { ...dados };
    const disp = novosDados.residencia[comodoKey].dispositivos.find(d => d.id === dispositivoId);
    if (disp) {
      disp.estado[campo] = valor;
      setDados(novosDados);
    }
  };

  if (!dados) return <p>Carregando dados da residência...</p>;

  const comodos = Object.keys(dados.residencia);
  const dispositivos = comodoSelecionado
    ? dados.residencia[comodoSelecionado].dispositivos
    : [];

  return (
    <div className="container">
      <h1>Residência Inteligente</h1>

      <select onChange={(e) => setComodoSelecionado(e.target.value)} value={comodoSelecionado}>
        <option value="">-- Selecione um cômodo --</option>
        {comodos.map((key) => (
          <option key={key} value={key}>
            {dados.residencia[key].nome}
          </option>
        ))}
      </select>

      {comodoSelecionado && (
        <div className="dispositivos">
          <h2>{dados.residencia[comodoSelecionado].nome}</h2>
          {dispositivos.map((disp) => (
            <div className="dispositivo" key={disp.id}>
              <h3>{disp.nome} <span>({disp.tipo})</span></h3>
              <p>
                Estado: <strong className={disp.estado.ligado ? 'ligado' : 'desligado'}>
                  {disp.estado.ligado ? 'Ligado' : 'Desligado'}
                </strong>
              </p>
              <p>Consumo: {disp.estado.consumoWatts}W</p>

              {/* LUZ */}
              {disp.tipo === "luz" && (
                <>
                  {disp.config?.dimmerizavel && (
                    <label>
                      Intensidade: 
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={disp.estado.intensidade}
                        onChange={(e) =>
                          handleChange(comodoSelecionado, disp.id, "intensidade", parseInt(e.target.value))
                        }
                      />
                      <span>{disp.estado.intensidade}%</span>
                    </label>
                  )}
                  {disp.config?.suportaCor && (
                    <label>
                      Cor:
                      <input
                        type="color"
                        value={disp.estado.cor}
                        onChange={(e) =>
                          handleChange(comodoSelecionado, disp.id, "cor", e.target.value)
                        }
                      />
                    </label>
                  )}
                </>
              )}

              {/* SMART TV */}
              {disp.tipo === "smart_tv" && (
                <>
                  <label>
                    Volume:
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={disp.estado.volume}
                      onChange={(e) =>
                        handleChange(comodoSelecionado, disp.id, "volume", parseInt(e.target.value))
                      }
                    />
                    <span>{disp.estado.volume}</span>
                  </label>
                  <label>
                    App:
                    <select
                      value={disp.estado.canal_app}
                      onChange={(e) =>
                        handleChange(comodoSelecionado, disp.id, "canal_app", e.target.value)
                      }
                    >
                      <option value="Netflix">Netflix</option>
                      <option value="YouTube">YouTube</option>
                      <option value="Prime Video">Prime Video</option>
                      <option value="GloboPlay">GloboPlay</option>
                    </select>
                  </label>
                </>
              )}

              {/* AR CONDICIONADO */}
              {disp.tipo === "ar_condicionado" && (
                <>
                  <label>
                    Temperatura:
                    <input
                      type="number"
                      min="16"
                      max="30"
                      value={disp.estado.temperatura}
                      onChange={(e) =>
                        handleChange(comodoSelecionado, disp.id, "temperatura", parseInt(e.target.value))
                      }
                    /> °C
                  </label>
                  <label>
                    Modo:
                    <select
                      value={disp.estado.modo}
                      onChange={(e) =>
                        handleChange(comodoSelecionado, disp.id, "modo", e.target.value)
                      }
                    >
                      <option value="refrigerar">Refrigerar</option>
                      <option value="ventilar">Ventilar</option>
                      <option value="desumidificar">Desumidificar</option>
                    </select>
                  </label>
                </>
              )}

              {/* CHUVEIRO */}
              {disp.tipo === "chuveiro_eletrico" && (
                <>
                  <label>
                    Temperatura:
                    <select
                      value={disp.estado.temperatura}
                      onChange={(e) =>
                        handleChange(comodoSelecionado, disp.id, "temperatura", e.target.value)
                      }
                    >
                      {disp.config?.niveis_temperatura?.map((nivel) => (
                        <option key={nivel} value={nivel}>{nivel}</option>
                      ))}
                    </select>
                  </label>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
