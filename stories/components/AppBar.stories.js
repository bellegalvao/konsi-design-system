export default {
  title: 'Componentes/App Bar',
  parameters: { controls: { disable: true }, backgrounds: { default: 'screen' } },
};

const css = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap');
    @import url('https://cdn.jsdelivr.net/npm/@mdi/font/css/materialdesignicons.min.css');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    .material-symbols-rounded {
      font-family: 'Material Symbols Rounded';
      font-size: 24px;
      font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      line-height: 1;
    }

    .section-label {
      font-family: 'Inter', sans-serif; font-size: 0.7rem; font-weight: 600;
      text-transform: uppercase; letter-spacing: 0.08em; color: #5E6772; margin-bottom: 12px;
    }

    /* appBar */
    .kds-appbar {
      width: 390px; max-width: 100%;
      background: #E8E8E8;
      font-family: 'Inter', sans-serif;
      border-radius: 4px;
      box-shadow: 0 1px 4px rgba(0,0,0,.08);
    }
    .kds-appbar__row {
      height: 36px; display: flex; align-items: center; padding: 0 4px;
    }
    .kds-appbar__icon-btn {
      width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
      background: none; border: none; cursor: pointer; color: #0A9F82; border-radius: 50%;
      flex-shrink: 0;
    }
    .kds-appbar__title {
      flex: 1; text-align: center; font-size: 1rem; font-weight: 600; color: #141514;
    }
    .kds-appbar__progress-track {
      height: 4px; background: #C6EDE5; border-radius: 0 0 4px 4px; overflow: hidden;
    }
    .kds-appbar__progress-fill {
      height: 100%; background: #0A9F82; border-radius: 2px; transition: width .3s;
    }

    /* homeAppBar */
    .kds-home-appbar {
      width: 390px; max-width: 100%; height: 147px;
      background: #0A9F82;
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 4px 0 16px;
      border-radius: 4px;
      box-shadow: 0 1px 4px rgba(0,0,0,.12);
      font-family: 'Inter', sans-serif;
    }
    .kds-home-appbar__greeting {
      font-size: 1.125rem; font-weight: 600; line-height: 28px; color: white;
    }
    .kds-home-appbar__actions { display: flex; align-items: center; }
    .kds-home-appbar__icon-btn {
      width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;
      color: white; background: none; border: none; cursor: pointer; position: relative;
    }
    .kds-home-appbar__icon-btn .mdi { font-size: 24px; line-height: 1; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; }
    .kds-home-appbar__badge {
      position: absolute; top: 6px; right: 6px; width: 8px; height: 8px;
      background: #B00020; border-radius: 50%; border: 1.5px solid #0A9F82;
    }

    /* settingsAppBar */
    .kds-settings-appbar {
      width: 390px; max-width: 100%;
      background: #fff; display: flex; align-items: center; gap: 12px;
      padding: 16px; border-radius: 4px;
      box-shadow: 0 1px 4px rgba(0,0,0,.08);
      font-family: 'Inter', sans-serif;
    }
    .kds-settings-appbar__avatar {
      width: 40px; height: 40px; border-radius: 50%; background: #077563;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .kds-settings-appbar__name {
      font-size: 0.9375rem; font-weight: 600; color: #141514;
      display: flex; align-items: center; gap: 4px;
    }
    .kds-settings-appbar__edit { color: #0A9F82; display: flex; align-items: center; }
    .kds-settings-appbar__edit .mdi { font-size: 14px; }
    .kds-settings-appbar__sub { font-size: 0.75rem; font-weight: 500; color: #5E6772; margin-top: 2px; }

    /* mainBottomBar */
    .kds-bottom-nav {
      width: 390px; max-width: 100%; height: 78px;
      background: #E8E8E8; display: flex; align-items: center;
      padding-bottom: 4px; border-radius: 4px;
      box-shadow: 0 -1px 4px rgba(0,0,0,.08);
      font-family: 'Inter', sans-serif;
    }
    .kds-bottom-nav__item {
      flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: 2px; background: none; border: none; cursor: pointer;
      font-size: 0.75rem; font-weight: 500; color: #141514; padding: 8px 0;
    }
    .kds-bottom-nav__item .mdi { font-size: 24px; line-height: 1; }
    .kds-bottom-nav__item--active { color: #0A9F82; }
    .kds-bottom-nav__item .kds-nav-filled  { display: none; }
    .kds-bottom-nav__item--active .kds-nav-outline { display: none; }
    .kds-bottom-nav__item--active .kds-nav-filled  { display: block; }
  </style>
`;

export const AppBarPadrao = () => `
  ${css}
  <div style="padding:40px;display:flex;flex-direction:column;gap:32px">

    <div>
      <div class="section-label">A · appBar — Padrão</div>
      <div class="kds-appbar">
        <div class="kds-appbar__row">
          <button class="kds-appbar__icon-btn" aria-label="Voltar">
            <span class="material-symbols-rounded">arrow_back</span>
          </button>
          <span class="kds-appbar__title">Dados Pessoais</span>
        </div>
      </div>
    </div>

    <div>
      <div class="section-label">A · appBar — Com trailing icon</div>
      <div class="kds-appbar">
        <div class="kds-appbar__row">
          <button class="kds-appbar__icon-btn" aria-label="Voltar">
            <span class="material-symbols-rounded">arrow_back</span>
          </button>
          <span class="kds-appbar__title">Simulação</span>
          <button class="kds-appbar__icon-btn" aria-label="Chat">
            <span class="material-symbols-rounded">forum</span>
          </button>
        </div>
      </div>
    </div>

  </div>
`;
AppBarPadrao.storyName = 'A · appBar — Padrão';

export const AppBarProgresso = () => `
  ${css}
  <div style="padding:40px;display:flex;flex-direction:column;gap:24px">

    <div>
      <div class="section-label">25%</div>
      <div class="kds-appbar">
        <div class="kds-appbar__row">
          <button class="kds-appbar__icon-btn" aria-label="Voltar">
            <span class="material-symbols-rounded">arrow_back</span>
          </button>
          <span class="kds-appbar__title">Revisão do Contrato</span>
        </div>
        <div class="kds-appbar__progress-track">
          <div class="kds-appbar__progress-fill" style="width:25%"></div>
        </div>
      </div>
    </div>

    <div>
      <div class="section-label">50%</div>
      <div class="kds-appbar">
        <div class="kds-appbar__row">
          <button class="kds-appbar__icon-btn" aria-label="Voltar">
            <span class="material-symbols-rounded">arrow_back</span>
          </button>
          <span class="kds-appbar__title">Revisão do Contrato</span>
        </div>
        <div class="kds-appbar__progress-track">
          <div class="kds-appbar__progress-fill" style="width:50%"></div>
        </div>
      </div>
    </div>

    <div>
      <div class="section-label">50% com trailing icon (chat)</div>
      <div class="kds-appbar">
        <div class="kds-appbar__row">
          <button class="kds-appbar__icon-btn" aria-label="Voltar">
            <span class="material-symbols-rounded">arrow_back</span>
          </button>
          <span class="kds-appbar__title">Simulação</span>
          <button class="kds-appbar__icon-btn" aria-label="Chat">
            <span class="material-symbols-rounded">forum</span>
          </button>
        </div>
        <div class="kds-appbar__progress-track">
          <div class="kds-appbar__progress-fill" style="width:50%"></div>
        </div>
      </div>
    </div>

    <div>
      <div class="section-label">100%</div>
      <div class="kds-appbar">
        <div class="kds-appbar__row">
          <button class="kds-appbar__icon-btn" aria-label="Voltar">
            <span class="material-symbols-rounded">arrow_back</span>
          </button>
          <span class="kds-appbar__title">Revisão do Contrato</span>
        </div>
        <div class="kds-appbar__progress-track">
          <div class="kds-appbar__progress-fill" style="width:100%"></div>
        </div>
      </div>
    </div>

  </div>
`;
AppBarProgresso.storyName = 'B · appBar — Com Progresso';

export const HomeAppBar = () => `
  ${css}
  <div style="padding:40px;display:flex;flex-direction:column;gap:24px">

    <div>
      <div class="section-label">Sem notificação</div>
      <div class="kds-home-appbar">
        <div class="kds-home-appbar__greeting">Olá, Douglas</div>
        <div class="kds-home-appbar__actions">
          <button class="kds-home-appbar__icon-btn" aria-label="Perfil">
            <span class="mdi mdi-account"></span>
          </button>
        </div>
      </div>
    </div>

    <div>
      <div class="section-label">Com notificação</div>
      <div class="kds-home-appbar">
        <div class="kds-home-appbar__greeting">Olá, Douglas</div>
        <div class="kds-home-appbar__actions">
          <button class="kds-home-appbar__icon-btn" aria-label="Perfil">
            <span class="mdi mdi-account"></span>
          </button>
          <button class="kds-home-appbar__icon-btn" aria-label="Notificações">
            <span class="mdi mdi-bell"></span>
            <span class="kds-home-appbar__badge"></span>
          </button>
        </div>
      </div>
    </div>

  </div>
`;
HomeAppBar.storyName = 'C · homeAppBar — Dashboard';

export const SettingsAppBar = () => `
  ${css}
  <div style="padding:40px;display:flex;flex-direction:column;gap:24px">

    <div>
      <div class="section-label">Com avatar</div>
      <div class="kds-settings-appbar">
        <div class="kds-settings-appbar__avatar">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg>
        </div>
        <div class="kds-settings-appbar__info">
          <div class="kds-settings-appbar__name">
            João Antonio Lago
            <span class="kds-settings-appbar__edit">
              <span class="mdi mdi-pencil"></span>
            </span>
          </div>
          <div class="kds-settings-appbar__sub">Governo de São Paulo</div>
        </div>
      </div>
    </div>

    <div>
      <div class="section-label">Sem avatar</div>
      <div class="kds-settings-appbar">
        <div class="kds-settings-appbar__info">
          <div class="kds-settings-appbar__name">
            João Antonio Lago
            <span class="kds-settings-appbar__edit">
              <span class="mdi mdi-pencil"></span>
            </span>
          </div>
          <div class="kds-settings-appbar__sub">Governo de São Paulo</div>
        </div>
      </div>
    </div>

  </div>
`;
SettingsAppBar.storyName = 'F · settingsAppBar';

export const MainBottomBar = () => `
  ${css}
  <div style="padding:40px;display:flex;flex-direction:column;gap:32px">

    <div>
      <div class="section-label">Início ativo</div>
      <div class="kds-bottom-nav">
        <button class="kds-bottom-nav__item kds-bottom-nav__item--active">
          <span class="mdi mdi-home kds-nav-filled"></span>
          <span class="mdi mdi-home-outline kds-nav-outline"></span>
          Início
        </button>
        <button class="kds-bottom-nav__item">
          <span class="mdi mdi-format-list-bulleted kds-nav-filled"></span>
          <span class="mdi mdi-format-list-bulleted-square kds-nav-outline"></span>
          Operações
        </button>
        <button class="kds-bottom-nav__item">
          <span class="mdi mdi-help-circle kds-nav-filled"></span>
          <span class="mdi mdi-help-circle-outline kds-nav-outline"></span>
          Ajuda
        </button>
        <button class="kds-bottom-nav__item">
          <span class="mdi mdi-cog kds-nav-filled"></span>
          <span class="mdi mdi-cog-outline kds-nav-outline"></span>
          Ajustes
        </button>
      </div>
    </div>

    <div>
      <div class="section-label">Operações ativo</div>
      <div class="kds-bottom-nav">
        <button class="kds-bottom-nav__item">
          <span class="mdi mdi-home kds-nav-filled"></span>
          <span class="mdi mdi-home-outline kds-nav-outline"></span>
          Início
        </button>
        <button class="kds-bottom-nav__item kds-bottom-nav__item--active">
          <span class="mdi mdi-format-list-bulleted kds-nav-filled"></span>
          <span class="mdi mdi-format-list-bulleted-square kds-nav-outline"></span>
          Operações
        </button>
        <button class="kds-bottom-nav__item">
          <span class="mdi mdi-help-circle kds-nav-filled"></span>
          <span class="mdi mdi-help-circle-outline kds-nav-outline"></span>
          Ajuda
        </button>
        <button class="kds-bottom-nav__item">
          <span class="mdi mdi-cog kds-nav-filled"></span>
          <span class="mdi mdi-cog-outline kds-nav-outline"></span>
          Ajustes
        </button>
      </div>
    </div>

  </div>
`;
MainBottomBar.storyName = 'D · mainBottomBar';
