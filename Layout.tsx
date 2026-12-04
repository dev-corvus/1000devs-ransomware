import React from 'react';
import { Outlet } from 'react-router-dom';
import { Cabecalho } from '../components/Cabecalho';
import { LogoPonteSaude } from '../components/LogoPonteSaude';

export const Layout: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--cor-fundo)] text-[var(--cor-texto)]">
      <Cabecalho />
      <main className="print-container mx-auto w-full max-w-[1360px] flex-1 px-4 py-5 sm:px-6 lg:py-7">
        <Outlet />
      </main>
      <footer className="no-print border-t border-[var(--cor-borda)] bg-[var(--cor-superficie)] px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-3">
          <LogoPonteSaude className="h-6 w-12 shrink-0" />
          <span className="text-xs font-medium tracking-wide text-[var(--cor-texto-suave)]">
            PROJETO FINAL - BOOTCAMP DE CYBERSECURITY (J&amp;J + EINSTEIN)
          </span>
        </div>
      </footer>
    </div>
  );
};
