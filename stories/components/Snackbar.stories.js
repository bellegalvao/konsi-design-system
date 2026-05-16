export default {
  title: 'Componentes/Snackbar',
  argTypes: {
    mensagem: { control: 'text' },
    variante: { control: 'select', options: ['default', 'success', 'error'] },
    comAcao:  { control: 'boolean' },
    labelAcao:{ control: 'text' },
  },
};

const css = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    .kds-snackbar {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 16px; border-radius: 4px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.15), 0 1px 3px rgba(0,0,0,0.30);
      width: 344px; max-width: 100%;
      background: #FBFBFB; font-family: 'Inter', sans-serif;
      font-size: 0.875rem; font-weight: 500; line-height: 1.43; color: #141514;
    }
    .kds-snackbar--success { background: #DDFBE7; }
    .kds-snackbar--error   { background: #FFF1F1; }
    .kds-snackbar__icon { flex-shrink: 0; width: 24px; height: 24px; display: flex; align-items: center; }
    .kds-snackbar__text { flex: 1; }
    .kds-snackbar__action {
      flex-shrink: 0; background: none; border: none;
      padding: 8px 12px; border-radius: 100px;
      font-family: 'Inter', sans-serif; font-size: 0.875rem; font-weight: 500;
      color: #0A9F82; cursor: pointer; white-space: nowrap;
    }
    .kds-snackbar--error .kds-snackbar__action { color: #FF6060; }

    .section-label {
      font-family: 'Inter', sans-serif; font-size: 0.7rem; font-weight: 600;
      text-transform: uppercase; letter-spacing: 0.08em; color: #5E6772; margin-bottom: 12px;
    }
  </style>
`;

const icon = {
  default: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#5E6772"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>`,
  success: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#1EA853"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14l-4-4 1.41-1.41L10 13.17l6.59-6.59L18 8l-8 8z"/></svg>`,
  error:   `<svg width="20" height="20" viewBox="0 0 24 24" fill="#FF6060"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>`,
};

const snackbar = (msg, variante = 'default', acao = '', modError = false) => `
  <div class="kds-snackbar kds-snackbar--${variante}">
    <div class="kds-snackbar__icon">${icon[variante] || icon.default}</div>
    <div class="kds-snackbar__text">${msg}</div>
    ${acao ? `<button class="kds-snackbar__action ${modError ? 'kds-snackbar__action--error' : ''}">${acao}</button>` : ''}
  </div>
`;

export const Interativo = ({ mensagem, variante, comAcao, labelAcao }) => `
  ${css}
  <div style="padding:40px;display:flex;align-items:center;justify-content:center">
    ${snackbar(mensagem, variante, comAcao ? labelAcao : '', variante === 'error')}
  </div>
`;
Interativo.args = { mensagem: 'Operação realizada com sucesso.', variante: 'default', comAcao: false, labelAcao: 'Desfazer' };

export const Variantes = () => `
  ${css}
  <div style="padding:40px;display:flex;flex-direction:column;gap:16px">
    <div class="section-label">Variantes</div>
    ${snackbar('Documento enviado com sucesso.', 'success', 'Ver')}
    ${snackbar('Não foi possível concluir. Tente novamente.', 'error', 'Tentar')}
    ${snackbar('Seus dados foram salvos.', 'default', 'Desfazer')}
    ${snackbar('Processando sua solicitação…', 'default')}
  </div>
`;
Variantes.storyName = 'Variantes';
