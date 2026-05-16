export default {
  title: 'Componentes/Input',
  argTypes: {
    label:       { control: 'text' },
    placeholder: { control: 'text' },
    suporte:     { control: 'text' },
    estado:      { control: 'select', options: ['default', 'focused', 'filled', 'error', 'disabled'] },
    comIconeEsq: { control: 'boolean' },
    comIconeDir: { control: 'boolean' },
  },
};

const css = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    .kds-field { position: relative; display: flex; flex-direction: column; gap: 4px; }
    .kds-field__inner { position: relative; display: flex; align-items: center; margin-top: 8px; }
    .kds-field__input {
      font-family: 'Inter', sans-serif; font-size: 1rem;
      color: #141514; background: #fff;
      border: 1px solid #CECFCD; border-radius: 8px;
      height: 56px; padding: 0 16px; width: 100%;
      outline: none; transition: border-color 0.2s, border-width 0.1s;
    }
    .kds-field__input:focus { border-color: #0A9F82; border-width: 2px; }
    .kds-field__label {
      position: absolute; left: 12px; top: 50%;
      transform: translateY(-50%); font-family: 'Inter', sans-serif;
      font-size: 1rem; color: #5E6772;
      pointer-events: none;
      transition: top 0.15s, font-size 0.15s, color 0.15s, background 0.15s;
      background: transparent; padding: 0 4px; line-height: 1;
    }
    .kds-field__input:focus ~ .kds-field__label,
    .kds-field__input:not(:placeholder-shown) ~ .kds-field__label {
      top: 0; transform: translateY(-50%);
      font-size: 0.75rem; color: #0A9F82; background: #fff;
    }
    .kds-field--filled .kds-field__label,
    .kds-field--focused .kds-field__label {
      top: 0; transform: translateY(-50%); font-size: 0.75rem; background: #fff;
    }
    .kds-field--focused .kds-field__label { color: #0A9F82; }
    .kds-field--focused .kds-field__input { border-color: #0A9F82; border-width: 2px; }
    .kds-field--error .kds-field__label   { top: 0; transform: translateY(-50%); font-size: 0.75rem; color: #FF6060; background: #fff; }
    .kds-field--error .kds-field__input   { border-color: #FF6060; border-width: 2px; }
    .kds-field--disabled .kds-field__input { background: #F5F5F5; color: #BDBDBD; cursor: not-allowed; }
    .kds-field--disabled .kds-field__label { color: #BDBDBD; }
    .kds-field__support { font-family: 'Inter', sans-serif; font-size: 0.75rem; color: #7C7C7C; padding-left: 2px; }
    .kds-field--error .kds-field__support   { color: #E51D1D; }
    .kds-field--focused .kds-field__support { color: #0A9F82; }
    .kds-field__icon {
      position: absolute; top: 50%; transform: translateY(-50%);
      display: flex; align-items: center; color: #5E6772; pointer-events: none;
      font-family: 'Material Symbols Rounded'; font-size: 20px;
    }
    .kds-field__icon--lead  { left: 14px; }
    .kds-field__icon--trail { right: 14px; }
    .kds-field--error .kds-field__icon--trail   { color: #FF6060; }
    .kds-field--focused .kds-field__icon--trail { color: #0A9F82; }
    .kds-field__input--with-lead  { padding-left: 44px; }
    .kds-field__input--with-trail { padding-right: 44px; }

    .section-label {
      font-family: 'Inter', sans-serif;
      font-size: 0.7rem; font-weight: 600;
      text-transform: uppercase; letter-spacing: 0.08em;
      color: #5E6772; margin-bottom: 12px;
    }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; max-width: 640px; }
  </style>
`;

const field = ({ label = 'Label', placeholder = ' ', suporte = '', estado = 'default', comEsq = false, comDir = false, value = '' } = {}) => {
  const leadClass = comEsq ? 'kds-field__input--with-lead' : '';
  const trailClass = comDir ? 'kds-field__input--with-trail' : '';
  const disabledAttr = estado === 'disabled' ? 'disabled' : '';
  const valueAttr = value ? `value="${value}"` : '';
  return `
    <div class="kds-field kds-field--${estado}">
      <div class="kds-field__inner">
        <input class="kds-field__input ${leadClass} ${trailClass}" placeholder="${placeholder}" ${disabledAttr} ${valueAttr} />
        <label class="kds-field__label">${label}</label>
        ${comEsq ? `<span class="kds-field__icon kds-field__icon--lead">search</span>` : ''}
        ${comDir ? `<span class="kds-field__icon kds-field__icon--trail">${estado === 'error' ? 'error' : 'visibility'}</span>` : ''}
      </div>
      ${suporte ? `<div class="kds-field__support">${suporte}</div>` : ''}
    </div>
  `;
};

export const Interativo = ({ label, placeholder, suporte, estado, comIconeEsq, comIconeDir }) =>
  `${css}<div style="padding:40px;max-width:360px">${field({ label, placeholder: placeholder || ' ', suporte, estado, comEsq: comIconeEsq, comDir: comIconeDir, value: estado === 'filled' ? 'Texto preenchido' : '' })}</div>`;
Interativo.args = { label: 'CPF', placeholder: ' ', suporte: '', estado: 'default', comIconeEsq: false, comIconeDir: false };

export const TodosEstados = () => `
  ${css}
  <div style="padding:40px;display:flex;flex-direction:column;gap:32px">
    <div>
      <div class="section-label">Estados</div>
      <div class="grid">
        ${field({ label: 'Default', estado: 'default', suporte: 'Texto de suporte' })}
        ${field({ label: 'Hover', estado: 'hovered', suporte: 'Campo em hover' })}
        ${field({ label: 'Focused', estado: 'focused', suporte: 'Campo em foco', placeholder: ' ' })}
        ${field({ label: 'Preenchido', estado: 'filled', value: 'João Silva', placeholder: ' ' })}
        ${field({ label: 'Erro', estado: 'error', suporte: 'CPF inválido', value: '123', placeholder: ' ' })}
        ${field({ label: 'Desabilitado', estado: 'disabled', value: '', placeholder: ' ' })}
      </div>
    </div>
    <div>
      <div class="section-label">Com ícones</div>
      <div class="grid">
        ${field({ label: 'Busca', estado: 'default', comEsq: true })}
        ${field({ label: 'Senha', estado: 'default', comDir: true })}
        ${field({ label: 'Erro com ícone', estado: 'error', comDir: true, suporte: 'Campo obrigatório' })}
        ${field({ label: 'Foco com ícone', estado: 'focused', comDir: true })}
      </div>
    </div>
  </div>
`;
TodosEstados.storyName = 'Todos os Estados';
