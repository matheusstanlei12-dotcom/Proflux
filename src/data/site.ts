import {
  Activity,
  AppWindow,
  Archive,
  BarChart3,
  Bot,
  BrainCircuit,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Construction,
  Database,
  Factory,
  FileText,
  FileSearch,
  Fingerprint,
  Gauge,
  HardHat,
  Layers3,
  LineChart,
  Microscope,
  MapPinned,
  MonitorCog,
  Network,
  PackageCheck,
  PanelsTopLeft,
  Plug,
  Route,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Timer,
  Truck,
  UserCheck,
  Wrench,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type CardItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type SimpleItem = {
  title: string;
  icon: LucideIcon;
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Tecnologias", href: "#tecnologias" },
  { label: "Contato", href: "#contato" },
];

export const heroStats = [
  { value: "360°", label: "visão operacional" },
  { value: "API", label: "integrações sob medida" },
  { value: "IA", label: "análise inteligente" },
];

export const problems: CardItem[] = [
  {
    title: "Informações espalhadas",
    description: "Planilhas, WhatsApp e arquivos soltos dificultando a rotina.",
    icon: Archive,
  },
  {
    title: "Falta de controle",
    description: "Processos acontecendo sem visibilidade, padrão ou gestão.",
    icon: Gauge,
  },
  {
    title: "Relatórios manuais",
    description: "Tempo perdido montando documentos e consolidando evidências.",
    icon: FileText,
  },
  {
    title: "Indicadores invisíveis",
    description: "Dificuldade para acompanhar produtividade, atrasos e resultados.",
    icon: Activity,
  },
  {
    title: "Histórico técnico perdido",
    description: "Dados importantes deixam de virar inteligência para a empresa.",
    icon: ClipboardList,
  },
  {
    title: "Pouca rastreabilidade",
    description: "Sem trilha confiável sobre responsáveis, etapas e alterações.",
    icon: Fingerprint,
  },
  {
    title: "Atrasos por baixa visibilidade",
    description: "Decisões reativas porque os gargalos aparecem tarde demais.",
    icon: Timer,
  },
  {
    title: "Baixa padronização",
    description: "Rotinas diferentes para o mesmo processo, gerando retrabalho.",
    icon: Workflow,
  },
];

export const solutions: CardItem[] = [
  {
    title: "Sistemas Web Personalizados",
    description: "Plataformas sob medida para centralizar dados, processos, usuários e relatórios.",
    icon: PanelsTopLeft,
  },
  {
    title: "Aplicativos Corporativos",
    description: "Aplicativos para operação em campo, checklist, inspeção, apontamentos e acompanhamento.",
    icon: Smartphone,
  },
  {
    title: "Dashboards e Indicadores",
    description: "Painéis inteligentes para acompanhar desempenho, produtividade, atrasos e resultados.",
    icon: BarChart3,
  },
  {
    title: "Análise de Falhas Inteligente",
    description: "Registro, investigação e tratativa de falhas com apoio de IA, histórico técnico e engenharia mecânica.",
    icon: Microscope,
  },
  {
    title: "Automação de Processos",
    description: "Fluxos digitais para reduzir retrabalho, eliminar tarefas manuais e padronizar rotinas.",
    icon: Bot,
  },
  {
    title: "IA e Automação Inteligente",
    description: "Recursos inteligentes para analisar dados, orientar decisões e automatizar etapas repetitivas do processo.",
    icon: BrainCircuit,
  },
  {
    title: "Relatórios Técnicos em PDF",
    description: "Geração automática de relatórios profissionais com dados, fotos, evidências e assinaturas.",
    icon: FileText,
  },
  {
    title: "Integrações",
    description: "Conexão com bancos de dados, APIs, ERPs, CRMs e sistemas externos.",
    icon: Plug,
  },
];

export const areas: SimpleItem[] = [
  { title: "Manutenção industrial", icon: Factory },
  { title: "PCM", icon: ClipboardCheck },
  { title: "Oficinas técnicas", icon: Wrench },
  { title: "Locadoras de equipamentos", icon: PackageCheck },
  { title: "Inspeção e checklist", icon: CheckCircle2 },
  { title: "Controle de frota", icon: Truck },
  { title: "Logística", icon: Route },
  { title: "Mineração", icon: HardHat },
  { title: "Construção", icon: Construction },
  { title: "Operações em campo", icon: MapPinned },
  { title: "Gestão de ativos", icon: Layers3 },
  { title: "Pequenas e médias empresas", icon: Building2 },
];

export const differentials: CardItem[] = [
  {
    title: "Soluções sob medida",
    description: "Projetos desenhados a partir da operação real da empresa.",
    icon: Sparkles,
  },
  {
    title: "Interface moderna e simples",
    description: "Telas objetivas, bonitas e fáceis de usar no dia a dia.",
    icon: AppWindow,
  },
  {
    title: "Segurança dos dados",
    description: "Arquitetura pensada para controle, acesso e proteção.",
    icon: ShieldCheck,
  },
  {
    title: "Acesso por perfil de usuário",
    description: "Permissões por função, área, responsabilidade e nível de gestão.",
    icon: UserCheck,
  },
  {
    title: "Banco de dados estruturado",
    description: "Informações organizadas para análise, histórico e escala.",
    icon: Database,
  },
  {
    title: "Sistemas escaláveis",
    description: "Base preparada para crescer com novas áreas, fluxos e indicadores.",
    icon: Network,
  },
  {
    title: "Relatórios automáticos",
    description: "Documentos profissionais emitidos com padrão e consistência.",
    icon: FileText,
  },
  {
    title: "Dashboards gerenciais",
    description: "Indicadores visuais para acompanhar prioridades em tempo real.",
    icon: LineChart,
  },
  {
    title: "Suporte e evolução contínua",
    description: "Melhorias acompanhadas conforme o processo amadurece.",
    icon: MonitorCog,
  },
  {
    title: "Experiência prática",
    description: "Conhecimento aplicado em processos reais, não apenas em telas.",
    icon: BrainCircuit,
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "Etapa 1",
    title: "Diagnóstico",
    description: "Entendemos o processo atual da empresa e identificamos gargalos.",
  },
  {
    step: "Etapa 2",
    title: "Planejamento",
    description: "Desenhamos a solução ideal com telas, fluxos, permissões e relatórios.",
  },
  {
    step: "Etapa 3",
    title: "Desenvolvimento",
    description: "Criamos o sistema com tecnologias modernas, segurança e foco na experiência do usuário.",
  },
  {
    step: "Etapa 4",
    title: "Implantação",
    description: "Configuramos o ambiente, usuários, dados iniciais e treinamento da equipe.",
  },
  {
    step: "Etapa 5",
    title: "Evolução",
    description: "Acompanhamos melhorias, novas funções e indicadores para crescimento contínuo.",
  },
];

export const failureAnalysisModes: CardItem[] = [
  {
    title: "Análise conduzida pelo cliente",
    description: "A equipe registra sintomas, evidências, fotos, peças, histórico e ações diretamente na plataforma.",
    icon: ClipboardCheck,
  },
  {
    title: "Análise com engenheiro Proflux",
    description: "Nosso engenheiro mecânico pode conduzir a investigação técnica, estruturar causas e orientar tratativas.",
    icon: Wrench,
  },
  {
    title: "IA analisando o sistema inteiro",
    description: "A inteligência cruza registros, recorrência, indicadores e padrões para sugerir causas prováveis e próximos passos.",
    icon: BrainCircuit,
  },
  {
    title: "Relatório técnico rastreável",
    description: "Cada análise pode gerar um relatório profissional com evidências, conclusão, plano de ação e histórico da falha.",
    icon: FileSearch,
  },
];

export const aiAutomationSignals = [
  "Sugestão de causa raiz",
  "Classificação de criticidade",
  "Histórico técnico centralizado",
  "Planos de ação recomendados",
  "Alertas de reincidência",
  "Relatórios automáticos",
];

export const contact = {
  email: "profluxtecnologia@gmail.com",
  whatsappDisplay: "31 9 7336-8101",
  whatsappNumber: "5531973368101",
};
