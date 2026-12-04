import {
  AcaoCorretivaAta,
  Agendamento,
  ConfigRodada,
  CopiaBackup,
  EventoLinhaTempo,
  EventoLog,
  ItemContingencia,
  PapelEquipe,
  RodadaNumero,
} from '../types/exercicio';

export const DATA_HOJE = '2026-12-03';
export const DATA_AMANHA = '2026-12-04';

export const UNIDADES_CLINICAS = [
  'Unidade Centro',
  'Unidade Jardins',
  'Unidade Pinheiros',
  'Unidade Santana',
] as const;

export const TIPOS_EXAME = [
  'Ressonância Magnética',
  'Tomografia Computadorizada',
  'Ecocardiograma Doppler',
  'Ultrassonografia Obstétrica',
  'Mamografia Digital',
  'Endoscopia Digestiva',
  'Raio-X Tórax',
  'Eletrocardiograma',
] as const;

export const HORARIOS_GRADE = [
  '07:30',
  '08:00',
  '08:30',
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
] as const;

export const PAPEIS_INICIAIS: PapelEquipe[] = [
  {
    id: 'ir_lead',
    titulo: 'Gestora de Crise / Coordenadora de Resposta a Incidentes (IR Lead)',
    sigla: 'IR Lead',
    responsabilidadeGeral:
      'Aciona a equipe, define severidade, alinha comunicação e valida decisões críticas.',
    nomeIntegrante: 'Integrante 1 (IR Lead)',
    focoPorRodada: {
      0: 'Alinhar prontidão da equipe antes do pico matinal.',
      1: 'Definir severidade crítica e autorizar contenção imediata.',
      2: 'Aprovar contingência e comunicado às unidades afetadas.',
      3: 'Decidir RPO/janela de restauração frente ao backup suspeito.',
      4: 'Validar retorno gradual e fechamento da crise.',
    },
  },
  {
    id: 'soc_csirt',
    titulo: 'Analista de Segurança / Resposta a Incidentes (SOC / CSIRT)',
    sigla: 'SOC / CSIRT',
    responsabilidadeGeral:
      'Triagem, análise forense, preservação de evidências, causa raiz e erradicação.',
    nomeIntegrante: 'Integrante 2 (SOC / CSIRT)',
    focoPorRodada: {
      0: 'Monitorar linha de base no EDR e autenticações.',
      1: 'Triar alertas .kaonashi e preservar evidências nos logs.',
      2: 'Rastrear movimento lateral para Centro e Jardins.',
      3: 'Analisar IOCs no snapshot das 06h00 vs. 22h00.',
      4: 'Confirmar erradicação antes de liberar leitura.',
    },
  },
  {
    id: 'infra_ti',
    titulo: 'Especialista de Infraestrutura e Redes (TI)',
    sigla: 'Infra / TI',
    responsabilidadeGeral:
      'Isolamento de rede/servidores, revogação de credenciais e restauração limpa.',
    nomeIntegrante: 'Integrante 3 (Infra / TI)',
    focoPorRodada: {
      0: 'Verificar saúde dos servidores e jobs de backup.',
      1: 'Isolar VLAN clínica e revogar svc_backup_sync.',
      2: 'Bloquear tráfego SMB lateral entre unidades.',
      3: 'Auditar hashes e preparar restore da cópia íntegra.',
      4: 'Subir leitura segura e estabilizar mensageria.',
    },
  },
  {
    id: 'continuidade',
    titulo: 'Coordenadora de Continuidade de Negócios e Operações Clínicas',
    sigla: 'Continuidade',
    responsabilidadeGeral:
      'Aciona contingência manual, prioriza exames e coordena a recepção.',
    nomeIntegrante: 'Integrante 4 (Continuidade)',
    focoPorRodada: {
      0: 'Acompanhar fluxo normal de atendimento.',
      1: 'Orientar recepção e triar exames urgentes da manhã.',
      2: 'Ativar fila compartilhada para exames prioritários.',
      3: 'Mapear agendamentos realizados após o último backup limpo.',
      4: 'Conciliar reservas manuais e confirmações aos pacientes.',
    },
  },
  {
    id: 'grc',
    titulo: 'Especialista de Sistemas e Governança / Riscos (GRC)',
    sigla: 'Sistemas / GRC',
    responsabilidadeGeral:
      'Mapeia riscos/ativos, valida testes funcionais, linha do tempo e Ata final.',
    nomeIntegrante: 'Integrante 5 (Sistemas / GRC)',
    focoPorRodada: {
      0: 'Manter matriz de dependências da Agenda.',
      1: 'Registrar detecção, riscos e decisões iniciais.',
      2: 'Documentar impacto em duas unidades e pendências.',
      3: 'Avaliar risco de reinfecção vs. perda de dados (RPO).',
      4: 'Validar testes em leitura e fechar a Ata.',
    },
  },
];

export const CONFIG_RODADAS: Record<RodadaNumero, ConfigRodada> = {
  0: {
    rodada: 0,
    horario: '07h30',
    titulo: 'Operação Normal',
    subtitulo: 'Pré-incidente · Serviços ativos',
    resumoEvento:
      'Central de atendimento operando normalmente às 07h30 com consulta, agendamentos e notificações ativos.',
    sinaisTecnicos: [
      'API da Agenda nominal.',
      'Notificações automáticas ativas.',
      'Backup das 06h00 concluído no log.',
    ],
    perguntasOrientadoras: [
      'Quais ativos da Agenda têm maior impacto assistencial?',
      'Papéis de contenção vs. contingência estão claros?',
    ],
    impactoOperacional: 'Operação integral sem restrições.',
  },
  1: {
    rodada: 1,
    horario: '08h00',
    titulo: '1. Detecção',
    subtitulo: 'Kaonashi ativo · Agenda indisponível',
    resumoEvento:
      'Agenda exibe Sistema indisponível. Consulta e criação bloqueadas após criptografia .kaonashi e nota LEIA_KAONASHI.txt.',
    sinaisTecnicos: [
      'Renomeação em massa .kaonashi em SRV-AGD-01.',
      'Tentativa de exclusão de Shadow Copies (vssadmin).',
      'Nota LEIA_KAONASHI.txt gerada nos volumes.',
      'Logon anômalo da conta svc_backup_sync.',
    ],
    perguntasOrientadoras: [
      'Qual severidade e fluxo de acionamento adotar?',
      'O que isolar imediatamente sem perder evidências voláteis?',
    ],
    impactoOperacional: 'Consulta, criação e notificações bloqueadas.',
  },
  2: {
    rodada: 2,
    horario: '08h30',
    titulo: '2. Aumento do Impacto',
    subtitulo: 'Duas unidades afetadas · Exames prioritários',
    resumoEvento:
      'Propagação confirmada para Unidade Centro e Unidade Jardins com exames prioritários pela manhã.',
    sinaisTecnicos: [
      'Tráfego SMB (445) atingiu UNID-CEN-APP01 e UNID-JRD-APP02.',
      'Impressão de etiquetas parada nas duas unidades.',
      'Exames prioritários aguardando fila manual.',
    ],
    perguntasOrientadoras: [
      'Ativar a fila de Contingência manual agora?',
      'Como orientar recepções Centro e Jardins?',
    ],
    impactoOperacional: 'Sistema bloqueado; contingência libera fila prioritária.',
  },
  3: {
    rodada: 3,
    horario: '09h15',
    titulo: '3. Suspeita sobre o Backup',
    subtitulo: 'Snapshot das 06h00 comprometido',
    resumoEvento:
      'Auditoria aponta Backup mais recente sob suspeita (06h00). Contingência permanece ativa.',
    sinaisTecnicos: [
      'BKP-2026-12-03-0600 contém kaonashi_upd.exe (05h42).',
      'Acesso inicial da madrugada detectado às 02h18.',
      'BKP-2026-12-02-2200 (22h00) íntegro e sem IOCs.',
    ],
    perguntasOrientadoras: [
      'Qual cópia de backup restaurar e com quais verificações?',
      'Como tratar agendamentos feitos após a cópia escolhida?',
    ],
    impactoOperacional: 'Agenda bloqueada; contingência segue ativa.',
  },
  4: {
    rodada: 4,
    horario: '11h00',
    titulo: '4. Retomada',
    subtitulo: 'Leitura sob validação · Conciliação pendente',
    resumoEvento:
      'Consulta volta em somente leitura após validação. Novas reservas exigem conciliar a contingência.',
    sinaisTecnicos: [
      'Instância restaurada de BKP-2026-12-02-2200 pronta para validação.',
      'Consulta liberada somente em leitura após aceite.',
      'Gateway de notificações com status independente.',
    ],
    perguntasOrientadoras: [
      'Quais testes validam a liberação em somente leitura?',
      'Como confirmar pacientes enquanto notificações estão offline?',
    ],
    impactoOperacional: 'Leitura validável; criação depende de conciliação.',
  },
};

export const COPIAS_BACKUP_DISPONIVEIS: CopiaBackup[] = [
  {
    id: 'BKP-2026-12-03-0600',
    rotulo: 'Snapshot Matinal · 03/12 às 06h00 (Mais recente)',
    dataHora: '2026-12-03 06:00',
    integridade: 'Suspeita',
    observacao: 'Contém binário kaonashi_upd.exe em staging (05h42). Alto risco de reinfecção.',
    hashSha256: 'e3b0c44298fc1c149afbf4c8996fb924...9a41 (divergente)',
  },
  {
    id: 'BKP-2026-12-02-2200',
    rotulo: 'Snapshot Noturno · 02/12 às 22h00 (Anterior à intrusão)',
    dataHora: '2026-12-02 22:00',
    integridade: 'Íntegra',
    observacao: 'Anterior ao acesso anômalo das 02h18. Janela de RPO de 10h até o incidente.',
    hashSha256: '4f8a91d2c7710be933aa48f90c22d18e...7c10 (validado)',
  },
  {
    id: 'BKP-2026-12-01-2200',
    rotulo: 'Cópia Imutável Offline · 01/12 às 22h00',
    dataHora: '2026-12-01 22:00',
    integridade: 'Íntegra (Fria)',
    observacao: 'Armazenamento air-gapped 100% isolado, porém exige reconciliar 34h de agenda.',
    hashSha256: '91bc02fe84a0194de3557a21bb44019a...3e88 (validado)',
  },
];

export const AGENDAMENTOS_INICIAIS: Agendamento[] = [
  {
    id: 'AGD-1001',
    pacienteId: 'PAC-4082',
    pacienteIniciais: 'M.S.O.',
    exame: 'Ressonância Magnética',
    unidade: 'Unidade Centro',
    data: DATA_HOJE,
    horario: '08:00',
    prioridade: 'Prioritário',
    statusReserva: 'Confirmado',
    statusConfirmacao: 'Automática enviada',
  },
  {
    id: 'AGD-1002',
    pacienteId: 'PAC-4119',
    pacienteIniciais: 'J.R.A.',
    exame: 'Tomografia Computadorizada',
    unidade: 'Unidade Jardins',
    data: DATA_HOJE,
    horario: '08:30',
    prioridade: 'Urgente',
    statusReserva: 'Confirmado',
    statusConfirmacao: 'Automática enviada',
  },
  {
    id: 'AGD-1003',
    pacienteId: 'PAC-4150',
    pacienteIniciais: 'A.C.F.',
    exame: 'Ecocardiograma Doppler',
    unidade: 'Unidade Centro',
    data: DATA_HOJE,
    horario: '09:00',
    prioridade: 'Prioritário',
    statusReserva: 'Confirmado',
    statusConfirmacao: 'Automática enviada',
  },
  {
    id: 'AGD-1004',
    pacienteId: 'PAC-4188',
    pacienteIniciais: 'R.P.L.',
    exame: 'Ultrassonografia Obstétrica',
    unidade: 'Unidade Pinheiros',
    data: DATA_HOJE,
    horario: '09:30',
    prioridade: 'Rotina',
    statusReserva: 'Confirmado',
    statusConfirmacao: 'Automática enviada',
  },
  {
    id: 'AGD-1005',
    pacienteId: 'PAC-4204',
    pacienteIniciais: 'C.M.B.',
    exame: 'Mamografia Digital',
    unidade: 'Unidade Santana',
    data: DATA_HOJE,
    horario: '10:00',
    prioridade: 'Rotina',
    statusReserva: 'Confirmado',
    statusConfirmacao: 'Automática enviada',
  },
  {
    id: 'AGD-1006',
    pacienteId: 'PAC-4231',
    pacienteIniciais: 'F.T.N.',
    exame: 'Endoscopia Digestiva',
    unidade: 'Unidade Jardins',
    data: DATA_HOJE,
    horario: '10:30',
    prioridade: 'Urgente',
    statusReserva: 'Aguardando confirmação',
    statusConfirmacao: 'Pendente (notificações offline)',
  },
  {
    id: 'AGD-1007',
    pacienteId: 'PAC-4267',
    pacienteIniciais: 'L.V.S.',
    exame: 'Raio-X Tórax',
    unidade: 'Unidade Pinheiros',
    data: DATA_HOJE,
    horario: '11:30',
    prioridade: 'Rotina',
    statusReserva: 'Confirmado',
    statusConfirmacao: 'Automática enviada',
  },
  {
    id: 'AGD-1008',
    pacienteId: 'PAC-4290',
    pacienteIniciais: 'E.G.M.',
    exame: 'Ressonância Magnética',
    unidade: 'Unidade Centro',
    data: DATA_AMANHA,
    horario: '08:30',
    prioridade: 'Prioritário',
    statusReserva: 'Confirmado',
    statusConfirmacao: 'Automática enviada',
  },
  {
    id: 'AGD-1009',
    pacienteId: 'PAC-4312',
    pacienteIniciais: 'H.D.K.',
    exame: 'Eletrocardiograma',
    unidade: 'Unidade Santana',
    data: DATA_AMANHA,
    horario: '10:00',
    prioridade: 'Rotina',
    statusReserva: 'Confirmado',
    statusConfirmacao: 'Automática enviada',
  },
];

export const FILA_CONTINGENCIA_INICIAL: ItemContingencia[] = [
  {
    id: 'CTG-201',
    pacienteId: 'PAC-4901',
    pacienteIniciais: 'D.A.P.',
    exame: 'Tomografia Computadorizada',
    unidade: 'Unidade Centro',
    data: DATA_HOJE,
    horario: '10:00',
    prioridade: 'Urgente',
    responsavelPapel: 'continuidade',
    responsavelNome: 'Integrante 4 (Continuidade)',
    estadoReserva: 'Solicitado',
    marcadoParaConciliacao: true,
    observacoes: 'Paciente em protocolo oncológico; aguarda retorno da recepção Centro.',
    criadoEm: '08:34',
  },
  {
    id: 'CTG-202',
    pacienteId: 'PAC-4908',
    pacienteIniciais: 'S.M.R.',
    exame: 'Ecocardiograma Doppler',
    unidade: 'Unidade Jardins',
    data: DATA_HOJE,
    horario: '11:00',
    prioridade: 'Prioritário',
    responsavelPapel: 'continuidade',
    responsavelNome: 'Integrante 4 (Continuidade)',
    estadoReserva: 'Confirmado com unidade',
    marcadoParaConciliacao: true,
    observacoes: 'Vaga confirmada por telefone com supervisão de enfermagem Jardins.',
    criadoEm: '08:41',
  },
];

export const LOGS_SIMULADOS_CENARIO: EventoLog[] = [
  // RODADA 0 — Linha de base normal
  {
    id: 'LOG-001',
    rodada: 0,
    timestamp: '06:00:12',
    fonte: 'Backup/VSS',
    severidade: 'Info',
    hostOuServico: 'BKP-VAULT-01',
    unidade: 'Datacenter Central',
    resumo: 'Snapshot matinal BKP-2026-12-03-0600 finalizado pelo agendador.',
    detalheTecnico:
      'job=daily_incr_0600 target=SRV-AGD-01 duration=184s size=42.8GB status=COMPLETED_WITH_WARNING(staging_write)',
    atorOuConta: 'svc_backup_sync',
    artefato: '/vault/snapshots/BKP-2026-12-03-0600.img',
    papeisRelacionados: ['infra_ti'],
    evidenciaPreservada: false,
  },
  {
    id: 'LOG-002',
    rodada: 0,
    timestamp: '07:28:40',
    fonte: 'Aplicação/Agenda',
    severidade: 'Info',
    hostOuServico: 'SRV-AGD-01',
    unidade: 'Central de Atendimento',
    resumo: 'Healthcheck da API Agenda de Exames nominal (99.98% uptime).',
    detalheTecnico:
      'GET /healthz 200 OK · db_pool=12/100 · notif_gateway=CONNECTED · active_sessions=28',
    atorOuConta: 'health_probe',
    papeisRelacionados: ['grc', 'infra_ti'],
    evidenciaPreservada: false,
  },
  {
    id: 'LOG-003',
    rodada: 0,
    timestamp: '07:31:05',
    fonte: 'Rede/AD',
    severidade: 'Info',
    hostOuServico: 'DC-AD-01',
    unidade: 'Matriz',
    resumo: 'Abertura de turno da Central de Atendimento autenticada sem falhas.',
    detalheTecnico:
      'EventID=4624 LogonType=2 Group=Central_Agendamento SuccessCount=14 FailedCount=0',
    atorOuConta: 'ou_central_atendimento',
    papeisRelacionados: ['soc_csirt'],
    evidenciaPreservada: false,
  },

  // RODADA 1 — Detecção do Kaonashi (08h00)
  {
    id: 'LOG-101',
    rodada: 1,
    timestamp: '07:58:19',
    fonte: 'Rede/AD',
    severidade: 'Alerta',
    hostOuServico: 'DC-AD-01',
    unidade: 'Datacenter Central',
    resumo: 'Logon interativo anômalo da conta de serviço svc_backup_sync em SRV-AGD-01.',
    detalheTecnico:
      'EventID=4624 LogonType=3 SrcIP=10.24.8.47 AuthPackage=NTLM Workstation=ADM-TEMP-09 (não inventariado)',
    atorOuConta: 'svc_backup_sync',
    artefato: 'IP 10.24.8.47 -> SRV-AGD-01',
    papeisRelacionados: ['soc_csirt', 'infra_ti'],
    evidenciaPreservada: false,
  },
  {
    id: 'LOG-102',
    rodada: 1,
    timestamp: '07:59:04',
    fonte: 'EDR/SIEM',
    severidade: 'Crítico',
    hostOuServico: 'SRV-AGD-01',
    unidade: 'Datacenter Central',
    resumo: 'Execução de comando de destruição de cópias de sombra (vssadmin).',
    detalheTecnico:
      'Process=cmd.exe -> vssadmin.exe delete shadows /all /quiet · Parent=kaonashi_crypt.exe · PID=8842 · EDR_Action=ALERT_AND_THROTTLE',
    atorOuConta: 'NT AUTHORITY\\SYSTEM (via svc_backup_sync)',
    artefato: 'C:\\Windows\\Temp\\kaonashi_crypt.exe',
    papeisRelacionados: ['soc_csirt', 'infra_ti', 'ir_lead'],
    evidenciaPreservada: false,
  },
  {
    id: 'LOG-103',
    rodada: 1,
    timestamp: '07:59:48',
    fonte: 'EDR/SIEM',
    severidade: 'Crítico',
    hostOuServico: 'SRV-AGD-01 / FS-CLINICO-01',
    unidade: 'Datacenter Central',
    resumo: 'Criptografia em massa com extensão .kaonashi e criação de LEIA_KAONASHI.txt.',
    detalheTecnico:
      'Rule=Ransomware_Mass_Rename · Rate=1.420 files/15s · Extension=.kaonashi · RansomNote=LEIA_KAONASHI.txt · AffectedShares=\\agenda_db,\\exames_laudos',
    atorOuConta: 'kaonashi_crypt.exe (SHA256: 8f9c2a...kaonashi)',
    artefato: 'E:\\Dados\\agenda_exames.db.kaonashi | LEIA_KAONASHI.txt',
    papeisRelacionados: ['soc_csirt', 'ir_lead', 'grc'],
    evidenciaPreservada: false,
  },
  {
    id: 'LOG-104',
    rodada: 1,
    timestamp: '08:00:05',
    fonte: 'Aplicação/Agenda',
    severidade: 'Crítico',
    hostOuServico: 'API-AGENDA-PROD',
    unidade: 'Central de Atendimento',
    resumo: 'Falha crítica ao abrir base de dados: arquivo bloqueado/criptografado (.kaonashi).',
    detalheTecnico:
      'ERR_STORAGE_LOCKED: Unable to open agenda_exames.db (detected suffix .kaonashi). Service entering circuit-breaker: CONSULTA=INDISPONIVEL, CRIACAO=BLOQUEADO.',
    atorOuConta: 'agenda-backend-worker',
    artefato: '/api/v1/agendamentos -> HTTP 503',
    papeisRelacionados: ['continuidade', 'grc', 'infra_ti'],
    evidenciaPreservada: false,
  },

  // RODADA 2 — Aumento do impacto (08h30)
  {
    id: 'LOG-201',
    rodada: 2,
    timestamp: '08:17:33',
    fonte: 'Rede/AD',
    severidade: 'Crítico',
    hostOuServico: 'FW-CLINICO-CORE',
    unidade: 'Unidade Centro / Unidade Jardins',
    resumo: 'Movimentação lateral SMB (445/TCP) detectada de SRV-AGD-01 para duas unidades.',
    detalheTecnico:
      'Src=10.24.1.10 (SRV-AGD-01) -> Dst=10.31.4.15 (UNID-CEN-APP01), 10.32.4.18 (UNID-JRD-APP02) · Proto=SMB2 · BytesOut=148MB',
    atorOuConta: 'svc_backup_sync',
    artefato: 'VLAN-10 -> VLAN-31 (Centro) / VLAN-32 (Jardins)',
    papeisRelacionados: ['infra_ti', 'soc_csirt'],
    evidenciaPreservada: false,
  },
  {
    id: 'LOG-202',
    rodada: 2,
    timestamp: '08:26:11',
    fonte: 'EDR/SIEM',
    severidade: 'Crítico',
    hostOuServico: 'UNID-CEN-APP01 / UNID-JRD-APP02',
    unidade: 'Unidade Centro / Unidade Jardins',
    resumo: 'Endpoints das unidades Centro e Jardins reportaram extensão .kaonashi local.',
    detalheTecnico:
      'HostsAffected=2 (UNID-CEN-APP01, UNID-JRD-APP02) · Pinheiros & Santana=CLEAN (isolados preventivamente) · PrintSpooler=DOWN',
    atorOuConta: 'kaonashi_worm_mod',
    artefato: 'LEIA_KAONASHI.txt replicado em 2 unidades',
    papeisRelacionados: ['soc_csirt', 'continuidade', 'ir_lead'],
    evidenciaPreservada: false,
  },
  {
    id: 'LOG-203',
    rodada: 2,
    timestamp: '08:30:02',
    fonte: 'Aplicação/Agenda',
    severidade: 'Alerta',
    hostOuServico: 'CENTRAL-FILA-PRIORIDADE',
    unidade: 'Central de Atendimento',
    resumo: 'Fila matinal registra exames prioritários represados nas unidades afetadas.',
    detalheTecnico:
      'PendingPriorityExams=3 (Tomografia Urgente Centro, Ecocardiograma Jardins, Ressonância Centro) · AutomatedChannel=OFFLINE',
    atorOuConta: 'monitor_fila_clinica',
    papeisRelacionados: ['continuidade', 'ir_lead'],
    evidenciaPreservada: false,
  },

  // RODADA 3 — Suspeita sobre o backup (09h15)
  {
    id: 'LOG-301',
    rodada: 3,
    timestamp: '02:18:45',
    fonte: 'Rede/AD',
    severidade: 'Alerta',
    hostOuServico: 'VPN-GW-02',
    unidade: 'Acesso Remoto',
    resumo: 'Correlação retroativa: acesso inicial suspeito registrado às 02h18 da madrugada.',
    detalheTecnico:
      'Retroactive SIEM Correlation · User=svc_backup_sync · SourceASN=AS28573 (anomalia geográfica) · Token=Legacy-VPN-NoMFA',
    atorOuConta: 'svc_backup_sync',
    artefato: 'Sessão VPN #99412 (02:18 - 05:50)',
    papeisRelacionados: ['soc_csirt', 'infra_ti'],
    evidenciaPreservada: false,
  },
  {
    id: 'LOG-302',
    rodada: 3,
    timestamp: '09:12:08',
    fonte: 'Backup/VSS',
    severidade: 'Crítico',
    hostOuServico: 'BKP-VAULT-01',
    unidade: 'Datacenter Central',
    resumo: 'Auditoria de imagem detectou binário suspeito dentro do snapshot das 06h00.',
    detalheTecnico:
      'Snapshot=BKP-2026-12-03-0600 · YARA_Match=KAONASHI_LOADER · File=\\ProgramData\\Cache\\kaonashi_upd.exe (ctime=05:42:19) · IntegrityStatus=COMPROMISED_SUSPECT',
    atorOuConta: 'bkp_integrity_scanner',
    artefato: 'BKP-2026-12-03-0600 (SOB SUSPEITA)',
    papeisRelacionados: ['infra_ti', 'soc_csirt', 'grc'],
    evidenciaPreservada: false,
  },
  {
    id: 'LOG-303',
    rodada: 3,
    timestamp: '09:14:55',
    fonte: 'Backup/VSS',
    severidade: 'Info',
    hostOuServico: 'BKP-VAULT-01',
    unidade: 'Datacenter Central',
    resumo: 'Snapshot noturno BKP-2026-12-02-2200 validado sem IOCs e com hash íntegro.',
    detalheTecnico:
      'Snapshot=BKP-2026-12-02-2200 · YARA_Match=0 · SHA256=4f8a91d2...7c10 · DeltaTransactionsAfter22h=18 agendamentos/alterações',
    atorOuConta: 'bkp_integrity_scanner',
    artefato: 'BKP-2026-12-02-2200 (CANDIDATO LIMPO)',
    papeisRelacionados: ['infra_ti', 'grc', 'continuidade'],
    evidenciaPreservada: false,
  },

  // RODADA 4 — Retomada (11h00)
  {
    id: 'LOG-401',
    rodada: 4,
    timestamp: '10:52:30',
    fonte: 'Backup/VSS',
    severidade: 'Info',
    hostOuServico: 'SRV-AGD-RESTORE-01',
    unidade: 'Ambiente Quarentena -> Produção',
    resumo: 'Restauração da cópia limpa concluída em sandbox para validação da equipe.',
    detalheTecnico:
      'RestoredFrom=BKP-2026-12-02-2200 · ScanResult=CLEAN · Mode=READ_ONLY_STAGED · AwaitingTeamValidation=true',
    atorOuConta: 'infra_restore_pipeline',
    artefato: 'SRV-AGD-RESTORE-01',
    papeisRelacionados: ['infra_ti', 'grc', 'soc_csirt'],
    evidenciaPreservada: false,
  },
  {
    id: 'LOG-402',
    rodada: 4,
    timestamp: '10:59:10',
    fonte: 'Aplicação/Agenda',
    severidade: 'Alerta',
    hostOuServico: 'NOTIF-GW-01',
    unidade: 'Serviço de Mensageria',
    resumo: 'Gateway de notificações automáticas mantido isolado aguardando rotação de chaves.',
    detalheTecnico:
      'Service=notif_gateway · Status=ISOLATED · Reason=Pending SMTP/API key rotation before automated patient dispatch.',
    atorOuConta: 'infra_ti',
    artefato: 'NOTIF-GW-01',
    papeisRelacionados: ['infra_ti', 'continuidade'],
    evidenciaPreservada: false,
  },
];

export const NOTA_RESGATE_KAONASHI = {
  tituloArquivo: 'LEIA_KAONASHI.txt',
  identificadorVitima: 'PONTE-SAUDE-2026-KNS',
  extensao: '.kaonashi',
  texto: `>>> KAONASHI LOCK <<<

"Não tenho rosto, mas vejo tudo o que guardam nos corredores."

Seus bancos de agenda clínica, laudos compartilhados e sistemas das unidades
foram selados com criptografia assimétrica. Tentativas de restaurar cópias
recentes contaminadas ou reiniciar os servidores sem nossa chave apenas
destruirão as tabelas de índice restantes.

Sistemas marcados no inventário:
- SRV-AGD-01 (Base de Agendamento de Exames)
- FS-CLINICO-01 (Repositório Compartilhado)
- UNID-CEN-APP01 / UNID-JRD-APP02 (Unidades Centro e Jardins)

ID do Caso: PONTE-SAUDE-2026-KNS
Portal de Negociação [AMBIENTE SIMULADO]: http://kaonashi-sim[.]onion/PONTE-SAUDE-2026-KNS

[AVISO DO EXERCÍCIO]: Este artefato é fictício e faz parte da simulação educacional
de resposta a incidentes da Ponte Saúde. Política institucional padrão proíbe pagamento
de resgate e prioriza contenção, preservação forense e restauração íntegra.`,
};

export const ACOES_CORRETIVAS_INICIAIS: AcaoCorretivaAta[] = [
  {
    id: 'ACT-01',
    descricao:
      'Implantar MFA obrigatório em VPN e restringir logon interativo da conta svc_backup_sync.',
    papelResponsavel: 'infra_ti',
    prazo: '2026-12-10',
    formaVerificacao: 'Auditoria de políticas no Active Directory e teste de bloqueio sem MFA.',
    concluida: false,
  },
  {
    id: 'ACT-02',
    descricao:
      'Criar regra de bloqueio automático no EDR para comandos de exclusão de Shadow Copies (vssadmin).',
    papelResponsavel: 'soc_csirt',
    prazo: '2026-12-08',
    formaVerificacao: 'Simulação controlada em host de homologação com registro de bloqueio no SIEM.',
    concluida: false,
  },
  {
    id: 'ACT-03',
    descricao:
      'Formalizar protocolo impresso e digital de conciliação da fila de contingência entre recepção e central.',
    papelResponsavel: 'continuidade',
    prazo: '2026-12-15',
    formaVerificacao: 'Teste simulado de conciliação com as unidades Centro e Jardins.',
    concluida: false,
  },
];

export const LINHA_TEMPO_INICIAL: EventoLinhaTempo[] = [
  {
    id: 'TL-001',
    rodada: 0,
    horarioSimulado: '07h30',
    titulo: 'Início do exercício — Operação Normal',
    descricao:
      'Central de atendimento operando com Agenda, criação de reservas e notificações automáticas disponíveis.',
    tipo: 'cenario',
  },
];
