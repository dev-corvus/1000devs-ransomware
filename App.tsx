import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ExercicioProvider } from './app/ExercicioContext';
import { Layout } from './app/Layout';
import { AgendamentoDetalhesPage } from './features/agenda/AgendamentoDetalhesPage';
import { AgendaListaPage } from './features/agenda/AgendaListaPage';
import { NovoAgendamentoPage } from './features/agenda/NovoAgendamentoPage';
import { ContingenciaPage } from './features/contingencia/ContingenciaPage';
import { AtaExercicioPage } from './features/exercicio/AtaExercicioPage';
import { LogsExercicioPage } from './features/exercicio/LogsExercicioPage';
import { PainelExercicioPage } from './features/exercicio/PainelExercicioPage';

export default function App() {
  return (
    <ExercicioProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/agenda" replace />} />
            <Route path="/agenda" element={<AgendaListaPage />} />
            <Route path="/agenda/novo" element={<NovoAgendamentoPage />} />
            <Route path="/agenda/:id" element={<AgendamentoDetalhesPage />} />
            <Route path="/contingencia" element={<ContingenciaPage />} />
            <Route path="/exercicio" element={<PainelExercicioPage />} />
            <Route path="/exercicio/logs" element={<LogsExercicioPage />} />
            <Route path="/exercicio/ata" element={<AtaExercicioPage />} />
            <Route path="*" element={<Navigate to="/agenda" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ExercicioProvider>
  );
}
