export default {
  title: 'Componentes/Chip',
  parameters: { controls: { disable: true } },
};

const css = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    .kds-chip {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 0 12px; height: 32px; border-radius: 100px;
      font-family: 'Inter', sans-serif; font-size: 0.875rem;
      font-weight: 500; white-space: nowrap; border: 1px solid transparent;
    }
    .kds-chip__dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .kds-chip--sm  { height: 24px; font-size: 0.625rem; }
    .kds-chip--md  { height: 32px; font-size: 0.75rem; }
    .kds-chip--lg  { height: 40px; font-size: 0.875rem; font-weight: 600; }

    .kds-chip--status-success { background: #DDFBE7; color: #1EA853; }
    .kds-chip--status-success .kds-chip__dot { background: #1EA853; }
    .kds-chip--status-error   { background: #FFF1F1; color: #FF6060; }
    .kds-chip--status-error   .kds-chip__dot { background: #FF6060; }
    .kds-chip--status-warning { background: #FEF9EC; color: #F3A42E; }
    .kds-chip--status-warning .kds-chip__dot { background: #F3A42E; }
    .kds-chip--status-info    { background: #F0F6F5; color: #0A9F82; }
    .kds-chip--status-info    .kds-chip__dot { background: #0A9F82; }
    .kds-chip--status-neutral { background: #F0F0F0; color: #5E6772; }
    .kds-chip--status-neutral .kds-chip__dot { background: #5E6772; }

    .kds-chip--filter-default  { background: #E8E8E8; border-color: #5E6772; color: #5E6772; cursor: pointer; }
    .kds-chip--filter-selected { background: #0A9F82; border-color: #0A9F82; color: #fff; cursor: pointer; }
    .kds-chip--filter-disabled { background: #fff; border-color: #BDBDBD; color: #BDBDBD; opacity: .5; }

    .section-label {
      font-family: 'Inter', sans-serif; font-size: 0.7rem; font-weight: 600;
      text-transform: uppercase; letter-spacing: 0.08em; color: #5E6772; margin-bottom: 12px;
    }
    .row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  </style>
`;

export const Status = () => `
  ${css}
  <div style="padding:40px;display:flex;flex-direction:column;gap:32px">
    <div>
      <div class="section-label">Status</div>
      <div class="row">
        <div class="kds-chip kds-chip--status-success"><div class="kds-chip__dot"></div>Aprovado</div>
        <div class="kds-chip kds-chip--status-error"><div class="kds-chip__dot"></div>Rejeitado</div>
        <div class="kds-chip kds-chip--status-warning"><div class="kds-chip__dot"></div>Pendente</div>
        <div class="kds-chip kds-chip--status-info"><div class="kds-chip__dot"></div>Em análise</div>
        <div class="kds-chip kds-chip--status-neutral"><div class="kds-chip__dot"></div>Inativo</div>
      </div>
    </div>
    <div>
      <div class="section-label">Tamanhos</div>
      <div class="row">
        <div class="kds-chip kds-chip--status-success kds-chip--sm"><div class="kds-chip__dot"></div>Small</div>
        <div class="kds-chip kds-chip--status-success kds-chip--md"><div class="kds-chip__dot"></div>Medium</div>
        <div class="kds-chip kds-chip--status-success kds-chip--lg"><div class="kds-chip__dot"></div>Large</div>
      </div>
    </div>
  </div>
`;
Status.storyName = 'Status';

export const Filtro = () => `
  ${css}
  <div style="padding:40px">
    <div class="section-label">Filter chips</div>
    <div class="row">
      <div class="kds-chip kds-chip--filter-selected">Todos</div>
      <div class="kds-chip kds-chip--filter-default">Consignado</div>
      <div class="kds-chip kds-chip--filter-default">FGTS</div>
      <div class="kds-chip kds-chip--filter-default">Cartão</div>
      <div class="kds-chip kds-chip--filter-disabled">Indisponível</div>
    </div>
  </div>
`;
Filtro.storyName = 'Filter (Toggle)';
