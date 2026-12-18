// Dados legais e textos da Política de Privacidade e dos Termos de Uso.
// Quando contratar o domínio, preencha SITE_DOMAIN (ex.: 'nexomp.com.br'); vazio, o texto diz "este site".

export const LEGAL = {
  controller: 'Matheus Augusto Cano Pimenta',
  cpf: '444.511.978-48',
  email: 'nexompinvestiment@gmail.com',
  updated: '14 de dezembro de 2026',
  year: 2026,
  foro: 'São Paulo/SP',
};

export const SITE_DOMAIN = '';
const site = SITE_DOMAIN ? `a página ${SITE_DOMAIN}` : 'este site';

export type LegalBlock = { h?: string; p?: string[]; ul?: string[] };
export type LegalDoc = { id: 'privacidade' | 'termos'; title: string; intro: string[]; blocks: LegalBlock[] };

export const PRIVACY: LegalDoc = {
  id: 'privacidade',
  title: 'Política de Privacidade',
  intro: [
    `Esta Política de Privacidade descreve como ${LEGAL.controller}, inscrito no CPF sob o nº ${LEGAL.cpf} ("Controlador"), coleta, utiliza, armazena e protege os dados pessoais dos visitantes e alunos ("Titulares") que acessam ${site}.`,
    'O tratamento de dados segue integralmente a Lei Geral de Proteção de Dados Pessoais (LGPD – Lei nº 13.709/2018) e o Marco Civil da Internet (Lei nº 12.965/2014).',
  ],
  blocks: [
    { h: '1. Dados Pessoais Coletados', p: ['Coletamos apenas os dados fornecidos voluntariamente por você nos formulários da página ou gerados automaticamente pela navegação:'],
      ul: [
        'Dados de identificação e contato: nome completo, e-mail e telefone/WhatsApp.',
        'Dados cadastrais e fiscais: CPF/CNPJ e endereço completo.',
        'Dados de pagamento: informações necessárias para processar a cobrança e confirmar a inscrição em mentorias ou cursos.',
        'Dados de navegação: endereço IP, data e hora de acesso e cookies estritamente essenciais ao funcionamento técnico da página.',
      ] },
    { h: '2. Finalidade e Base Legal do Tratamento', p: ['Os dados coletados são utilizados para as seguintes finalidades:'],
      ul: [
        'Atendimento e envio de informações: responder dúvidas, enviar detalhes sobre mentorias e cursos via e-mail ou WhatsApp (base legal: consentimento ou procedimentos preliminares relacionados a contrato).',
        'Inscrição, entrega e faturamento: processar pagamentos, emitir recibos/notas fiscais e liberar o acesso às mentorias e cursos contratados (base legal: execução de contrato e cumprimento de obrigação legal).',
        'Segurança e cumprimento legal: manter registros de acesso conforme exige o Marco Civil da Internet e prevenir fraudes (base legal: cumprimento de obrigação legal e legítimo interesse).',
      ] },
    { h: '3. Cookies', p: ['Esta página utiliza apenas cookies estritamente essenciais, necessários para o carregamento correto do site, segurança dos formulários e funcionamento técnico. Não utilizamos cookies de publicidade, rastreamento comportamental ou ferramentas de análise de terceiros.'] },
    { h: '4. Compartilhamento e Segurança dos Dados', p: ['Seus dados não são vendidos ou alugados. O compartilhamento ocorre apenas quando estritamente necessário para:'],
      ul: [
        'Intermediadores financeiros ou plataformas de pagamento responsáveis pelo processamento seguro das transações;',
        'Serviços de hospedagem do site, servidores de e-mail, aplicativo de mensagens (WhatsApp) e plataformas de entrega dos cursos/mentorias;',
        'Cumprimento de obrigações legais, fiscais ou ordens judiciais.',
      ] },
    { p: ['Adotamos medidas técnicas de segurança, como criptografia em trânsito (protocolo HTTPS/SSL) e controle de acesso restrito, para proteger os dados contra acessos não autorizados, perda ou alteração.'] },
    { h: '5. Tempo de Armazenamento', p: ['Os dados são mantidos apenas pelo tempo necessário para cumprir as finalidades acima ou pelos prazos exigidos por lei (como prazos fiscais e o prazo mínimo de 6 meses para registros de acesso previsto no Marco Civil da Internet).'] },
    { h: '6. Direitos do Titular e Contato (Encarregado / DPO)', p: ['Você pode solicitar a qualquer momento a confirmação do tratamento, acesso, correção, anonimização, portabilidade, eliminação dos seus dados ou a revogação do seu consentimento.', 'Para exercer seus direitos, entre em contato diretamente pelo canal:'],
      ul: [`Responsável: ${LEGAL.controller}`, `E-mail: ${LEGAL.email}`] },
    { h: '7. Aviso Legal', p: [
      'A Nexomp oferece mentoria de caráter educacional sobre uso de inteligência artificial e organização financeira. Os encontros não constituem recomendação de compra ou venda de valores mobiliários nem promessa de rentabilidade. Todo investimento envolve risco.',
      'Os dados de pesquisas citados no site trazem a fonte original. Claude é marca da Anthropic, ChatGPT é marca da OpenAI e Gemini é marca do Google; a Nexomp é independente e não tem vínculo com essas empresas.',
    ] },
  ],
};

export const TERMS: LegalDoc = {
  id: 'termos',
  title: 'Termos de Uso',
  intro: [`Ao acessar e utilizar ${site}, operado por ${LEGAL.controller}, CPF nº ${LEGAL.cpf}, você concorda com os termos abaixo.`],
  blocks: [
    { h: '1. Objeto', p: ['Esta página tem como finalidade apresentar e comercializar mentorias e cursos, além de permitir o cadastro de interessados para recebimento de informações e contato comercial.'] },
    { h: '2. Responsabilidades do Usuário', p: ['Ao preencher formulários ou contratar mentorias e cursos nesta página, o usuário declara:'],
      ul: [
        'Ser maior de 18 anos ou estar devidamente representado por responsável legal;',
        'Fornecer informações verdadeiras, exatas e atualizadas;',
        'Não utilizar o site para fins ilícitos, envio de spam, tentativas de invasão ou violação de direitos de terceiros.',
      ] },
    { h: '3. Propriedade Intelectual', p: [`Todo o conteúdo exibido nesta página — incluindo textos, imagens, vídeos, materiais didáticos, marca, layout e código-fonte — é de propriedade exclusiva de ${LEGAL.controller} ou licenciado para uso, sendo proibida sua cópia, gravação, compartilhamento ou reprodução sem autorização prévia por escrito.`] },
    { h: '4. Pagamentos, Cancelamento e Arrependimento',
      ul: [
        'Os valores, formas de pagamento e condições de acesso às mentorias e cursos são informados claramente antes da finalização da compra.',
        `Em conformidade com o art. 49 do Código de Defesa do Consumidor, o aluno/cliente tem direito ao arrependimento e reembolso integral em até 7 (sete) dias corridos a contar da contratação ou da liberação do acesso, mediante solicitação pelo e-mail ${LEGAL.email}.`,
      ] },
    { h: '5. Limitação de Responsabilidade',
      ul: [
        'Embora busquemos manter a página sempre disponível e segura, não nos responsabilizamos por eventuais indisponibilidades temporárias causadas por falhas de conexão, servidores de terceiros ou casos fortuitos.',
        'Os conteúdos das mentorias e cursos têm caráter estritamente educacional e informativo, não garantindo resultados financeiros específicos.',
      ] },
    { h: '6. Alterações e Foro', p: [`Estes Termos podem ser atualizados a qualquer momento, com a nova data indicada no topo do documento. Aplica-se a legislação brasileira, ficando eleito o foro da comarca de ${LEGAL.foro}, ressalvado o foro de domicílio do consumidor nos casos previstos pelo Código de Defesa do Consumidor.`] },
  ],
};

export const MARKETING_LINE = 'Aceito receber novidades, conteúdos e ofertas por e-mail ou WhatsApp.';
