
const eocTranslations = {
  en: {
    network: "GRID", charging: "CHARGING", discharging: "DISCHARGING", standby: "STANDBY",
    production: "PRODUCTION", today: "TODAY", tomorrow: "TOMORROW", battery: "BATTERY", off: "OFF",
    loading: "Loading...", z_charge: "Priority Charge", z_discharge: "Priority Discharge", z_off: "Off",
    import: "IMPORT", export: "EXPORT",

    editor_grid_entity: "Grid Entity", editor_battery_entities: "Battery Level Entities",
    editor_battery_power_entities: "Battery Power Entities", editor_solar_entities: "Solar Production Entities",
    editor_operation_state_entity: "Operation State Entity", editor_zendure_mode_entity: "Zendure Mode (select)",
    editor_tempo_today_entity: "Tempo Today", editor_tempo_tomorrow_entity: "Tempo Tomorrow",
    editor_grid_max: "Grid Max (W)", editor_solar_max: "Solar Max (W)",
    editor_battery_max: "Battery Max (%)", 
    editor_battery_power_max: "Fixed Max Battery Power (W)",
    editor_battery_power_max_entity: "Dynamic Max Battery Power Entity (Zendure)",
    editor_battery_capacity_wh: "Battery Capacity (Wh)", 
    editor_grid_warning_threshold: "Grid Warning Threshold (W)",
    editor_grid_alert_threshold: "Grid Alert Threshold (W)", 
    editor_bidirectional_mode: "Gauge Mode",
    editor_show_zendure_mode: "Show Zendure Mode", editor_show_tempo: "Show Tempo",
    editor_enable_breathing: "Breathing Animation", editor_gauge_opacity: "Orbit Opacity",
    editor_show_ring_labels: "Show Ring Labels",
    editor_padding_top: "Top Padding (px)",
    editor_padding_bottom: "Bottom Padding (px)",
    opt_bidirectional: "Dynamic (Two directions)", opt_normal: "Standard (Clockwise)",
    opt_percent: "Percent", opt_power: "Power", opt_total: "Total", opt_detail: "Detail",
    header_entities: "Entities", header_settings: "Max Settings & Thresholds", header_display: "Display Options",
    header_colors: "Colors",
    editor_color_grid_import: "Grid Import", editor_color_grid_export: "Grid Export",
    editor_color_solar: "Solar", editor_color_battery: "Battery",
    editor_color_battery_charge: "Battery Charging", editor_color_battery_discharge: "Battery Discharging",
    editor_color_tempo_blue: "Tempo Blue", editor_color_tempo_white: "Tempo White", editor_color_tempo_red: "Tempo Red",
    editor_color_theme: "Color Theme",
    theme_default: "Default", theme_lavender: "Lavender", theme_candy: "Candy",
    theme_neon: "Neon", theme_sunset: "Sunset", theme_nostromo: "Nostromo", theme_custom: "Custom"
  },
  fr: {
    network: "RÉSEAU", charging: "CHARGE", discharging: "DÉCHARGE", standby: "VEILLE",
    production: "PRODUCTION", today: "AUJOURD'HUI", tomorrow: "DEMAIN", battery: "BATTERIE", off: "ARRÊT",
    loading: "Chargement...", z_charge: "Charge Prioritaire", z_discharge: "Décharge Prioritaire", z_off: "Arrêt (Off)",
    import: "IMPORT", export: "EXPORT",

    editor_grid_entity: "Entité réseau (grid)", editor_battery_entities: "Entités niveau batterie",
    editor_battery_power_entities: "Entités puissance batterie", editor_solar_entities: "Entités production solaire",
    editor_operation_state_entity: "État opérationnel", editor_zendure_mode_entity: "Mode Zendure (select)",
    editor_tempo_today_entity: "Tempo Aujourd'hui", editor_tempo_tomorrow_entity: "Tempo Demain",
    editor_grid_max: "Max Réseau (W)", editor_solar_max: "Max Solaire (W)",
    editor_battery_max: "Max Batterie (%)", 
    editor_battery_power_max: "Puissance Batterie Max - Fixe (W)",
    editor_battery_power_max_entity: "Puissance Batterie Max - Entité (Zendure)",
    editor_battery_capacity_wh: "Capacité Batterie (Wh)", 
    editor_grid_warning_threshold: "Seuil Alerte Réseau (W)",
    editor_grid_alert_threshold: "Seuil Critique Réseau (W)", 
    editor_bidirectional_mode: "Mode de la jauge",
    editor_show_zendure_mode: "Afficher mode Zendure", editor_show_tempo: "Afficher Tempo",
    editor_enable_breathing: "Animation respiration", editor_gauge_opacity: "Opacité orbites",
    editor_show_ring_labels: "Afficher labels anneaux",
    editor_padding_top: "Padding haut (px)",
    editor_padding_bottom: "Padding bas (px)",
    opt_bidirectional: "Dynamique (Deux sens)", opt_normal: "Standard (Sens horaire)",
    opt_percent: "Pourcentage", opt_power: "Puissance", opt_total: "Total", opt_detail: "Détail",
    header_entities: "Entités", header_settings: "Réglages Max & Seuils", header_display: "Options d'affichage",
    header_colors: "Couleurs",
    editor_color_grid_import: "Import réseau", editor_color_grid_export: "Export réseau",
    editor_color_solar: "Solaire", editor_color_battery: "Batterie",
    editor_color_battery_charge: "Batterie en charge", editor_color_battery_discharge: "Batterie en décharge",
    editor_color_tempo_blue: "Tempo Bleu", editor_color_tempo_white: "Tempo Blanc", editor_color_tempo_red: "Tempo Rouge",
    editor_color_theme: "Thème de couleurs",
    theme_default: "Par défaut", theme_lavender: "Lavande", theme_candy: "Candy",
    theme_neon: "Néon", theme_sunset: "Coucher de soleil", theme_nostromo: "Nostromo", theme_custom: "Personnalisé"
  },
  es: {
    network: "RED", charging: "CARGANDO", discharging: "DESCARGANDO", standby: "ESPERA",
    production: "PRODUCCIÓN", today: "HOY", tomorrow: "MAÑANA", battery: "BATERÍA", off: "APAGADO",
    loading: "Cargando...", z_charge: "Carga Prioritaria", z_discharge: "Descarga Prioritaria", z_off: "Apagado",
    import: "IMPORT", export: "EXPORT",

    editor_grid_entity: "Entidad de red (grid)", editor_battery_entities: "Entidades nivel de batterie",
    editor_battery_power_entities: "Entidades potencia de batterie", editor_solar_entities: "Entidades producción solar",
    editor_operation_state_entity: "Estado operativo", editor_zendure_mode_entity: "Modo Zendure (select)",
    editor_tempo_today_entity: "Tempo Hoy", editor_tempo_tomorrow_entity: "Tempo Mañana",
    editor_grid_max: "Max Red (W)", editor_solar_max: "Max Solar (W)",
    editor_battery_max: "Max Batería (%)", 
    editor_battery_power_max: "Potencia Batería Max - Fija (W)",
    editor_battery_power_max_entity: "Potencia Batería Max - Entidad (Zendure)",
    editor_battery_capacity_wh: "Capacidad (Wh)", 
    editor_grid_warning_threshold: "Umbral Advertencia (W)",
    editor_grid_alert_threshold: "Umbral Crítico (W)", 
    editor_bidirectional_mode: "Modo de indicador",
    editor_show_zendure_mode: "Mostrar modo Zendure", editor_show_tempo: "Mostrar Tempo",
    editor_enable_breathing: "Animación de respiración", editor_gauge_opacity: "Opacidad de órbitas",
    editor_show_ring_labels: "Mostrar etiquetas de anillos",
    editor_padding_top: "Margen superior (px)",
    editor_padding_bottom: "Margen inferior (px)",
    opt_bidirectional: "Dinámico (Dos sentidos)", opt_normal: "Estándar (Sentido horario)",
    opt_percent: "Porcentaje", opt_power: "Potencia", opt_total: "Total", opt_detail: "Detalle",
    header_entities: "Entidades", header_settings: "Ajustes Máximos", header_display: "Opciones de Visualización",
    header_colors: "Colores",
    editor_color_grid_import: "Importación red", editor_color_grid_export: "Exportación red",
    editor_color_solar: "Solar", editor_color_battery: "Batería",
    editor_color_battery_charge: "Batería cargando", editor_color_battery_discharge: "Batería descargando",
    editor_color_tempo_blue: "Tempo Azul", editor_color_tempo_white: "Tempo Blanco", editor_color_tempo_red: "Tempo Rojo",
    editor_color_theme: "Tema de colores",
    theme_default: "Por defecto", theme_lavender: "Lavanda", theme_candy: "Candy",
    theme_neon: "Neón", theme_sunset: "Atardecer", theme_nostromo: "Nostromo", theme_custom: "Personalizado"
  },
  de: {
    network: "NETZ", charging: "LÄDT", discharging: "ENTLÄDT", standby: "STANDBY",
    production: "PRODUKTION", today: "HEUTE", tomorrow: "MORGEN", battery: "BATTERIE", off: "AUS",
    loading: "Wird geladen...", z_charge: "Vorrangige Ladung", z_discharge: "Vorrangige Entladung", z_off: "Aus",
    import: "IMPORT", export: "EXPORT",

    editor_grid_entity: "Netz-Entität (grid)", editor_battery_entities: "Batteriestand-Entitäten",
    editor_battery_power_entities: "Batterieleistung-Entitäten", editor_solar_entities: "Solarproduktion-Entitäten",
    editor_operation_state_entity: "Batteriestatus", editor_zendure_mode_entity: "Zendure-Modus (select)",
    editor_tempo_today_entity: "Tempo Heute", editor_tempo_tomorrow_entity: "Tempo Morgen",
    editor_grid_max: "Max Netz (W)", editor_solar_max: "Max Solar (W)",
    editor_battery_max: "Max Batterie (%)", 
    editor_battery_power_max: "Max Batterieleistung - Fix (W)",
    editor_battery_power_max_entity: "Max Batterieleistung - Entität (Zendure)",
    editor_battery_capacity_wh: "Capacité (Wh)", 
    editor_grid_warning_threshold: "Netz-Warnschwelle (W)",
    editor_grid_alert_threshold: "Netz-Kritische Schwelle (W)", 
    editor_bidirectional_mode: "Anzeigemodus",
    editor_show_zendure_mode: "Zendure-Modus anzeigen", editor_show_tempo: "Tempo anzeigen",
    editor_enable_breathing: "Atmungsanimation", editor_gauge_opacity: "Orbit-Deckkraft",
    editor_show_ring_labels: "Ringbeschriftungen anzeigen",
    editor_padding_top: "Oberer Abstand (px)",
    editor_padding_bottom: "Unterer Abstand (px)",
    opt_bidirectional: "Dynamisch (Zwei Richtungen)", opt_normal: "Standard (Im Uhrzeigersinn)",
    opt_percent: "Prozent", opt_power: "Leistung", opt_total: "Gesamt", opt_detail: "Detail",
    header_entities: "Entitäten", header_settings: "Max-Einstellungen", header_display: "Anzeigeoptionen",
    header_colors: "Farben",
    editor_color_grid_import: "Netz-Import", editor_color_grid_export: "Netz-Export",
    editor_color_solar: "Solar", editor_color_battery: "Batterie",
    editor_color_battery_charge: "Batterie laden", editor_color_battery_discharge: "Batterie entladen",
    editor_color_tempo_blue: "Tempo Blau", editor_color_tempo_white: "Tempo Weiß", editor_color_tempo_red: "Tempo Rot",
    editor_color_theme: "Farbthema",
    theme_default: "Standard", theme_lavender: "Lavendel", theme_candy: "Candy",
    theme_neon: "Neon", theme_sunset: "Sonnenuntergang", theme_nostromo: "Nostromo", theme_custom: "Benutzerdefiniert"
  }
};

const eocIcons = {
  'grid': 'M8.28,5.45L6.5,4.55L7.76,2H16.23L17.5,4.55L15.72,5.44L15,4H9L8.28,5.45M18.62,8H14.09L13.3,5H10.7L9.91,8H5.38L4.1,10.55L5.89,11.44L6.62,10H17.38L18.1,11.45L19.89,10.56L18.62,8M17.77,22H15.7L15.46,21.1L12,15.9L8.53,21.1L8.3,22H6.23L9.12,11H11.19L10.83,12.35L12,14.1L13.16,12.35L12.81,11H14.88L17.77,22M11.4,15L10.5,13.65L9.32,18.13L11.4,15M14.68,18.12L13.5,13.64L12.6,15L14.68,18.12Z',
  'grid-export': 'M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z',
  'battery': 'M16,20H8V6H16M16.67,4H15V2H9V4H7.33A0.67,0.67 0 0,0 6.67,4.67V21.33A0.67,0.67 0 0,0 7.33,22H16.67A0.67,0.67 0 0,0 17.33,21.33V4.67A0.67,0.67 0 0,0 16.67,4Z',
  'battery-charging': 'M11,20V13H8L13,4V11H16L11,20M16.67,4H15V2H9V4H7.33A0.67,0.67 0 0,0 6.67,4.67V21.33A0.67,0.67 0 0,0 7.33,22H16.67A0.67,0.67 0 0,0 17.33,21.33V4.67A0.67,0.67 0 0,0 16.67,4Z',
  'solar': 'M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z',
  'zendure': 'M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z'
};

const eocDefaultColors = {
  grid_import: '#3498db', grid_export: '#2ecc71', solar: '#FFD700',
  battery: '#FF6B35', battery_charge: '#e74c3c', battery_discharge: '#2ecc71',
  tempo_blue: '#4A90E2', tempo_white: '#E8E8E8', tempo_red: '#E74C3C'
};
const eocColorThemes = {
  default: { ...eocDefaultColors },
  lavender: {
    grid_import: '#6367ff', grid_export: '#8494ff', solar: '#ffdbfd',
    battery: '#c9beff', battery_charge: '#4e52cc', battery_discharge: '#ff8ef5',
    tempo_blue: '#6367ff', tempo_white: '#e0d8ff', tempo_red: '#ff6b8a'
  },
  candy: {
    grid_import: '#44acff', grid_export: '#89d4ff', solar: '#f9f6c4',
    battery: '#fe9ec7', battery_charge: '#3388cc', battery_discharge: '#ff6ba8',
    tempo_blue: '#44acff', tempo_white: '#f9f6c4', tempo_red: '#fe9ec7'
  },
  neon: {
    grid_import: '#6aece1', grid_export: '#26ccc2', solar: '#fff57e',
    battery: '#ffb76c', battery_charge: '#1fa89f', battery_discharge: '#ff8c3a',
    tempo_blue: '#00e5ff', tempo_white: '#fff57e', tempo_red: '#ff4444'
  },
  sunset: {
    grid_import: '#f26076', grid_export: '#458b73', solar: '#ffd150',
    battery: '#ff9760', battery_charge: '#cc4d60', battery_discharge: '#5aab93',
    tempo_blue: '#458b73', tempo_white: '#ffd150', tempo_red: '#f26076'
  },
  nostromo: {
    grid_import: '#00ff41', grid_export: '#00e5ff', solar: '#ccaa00',
    battery: '#ff8c00', battery_charge: '#b2ff59', battery_discharge: '#ff3333',
    tempo_blue: '#00e5ff', tempo_white: '#b2ff59', tempo_red: '#ff3333'
  }
};
const eocSafeColorPattern = /^[a-zA-Z0-9#(),. %_\-]+$/;
const eocShorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
const eocFullHexRegex = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i;
const eocSolarProductionRegex = /(Solar|Production)/gi;
const eocTempoKeywords = [
  { key: 'tempo_blue', words: ['bleu', 'blue'] },
  { key: 'tempo_white', words: ['blanc', 'white'] },
  { key: 'tempo_red', words: ['rouge', 'red'] }
];
class EnergyOrbitCardBase extends HTMLElement {
  _t(key) {
    const lang = (this._hass && this._hass.language) ? this._hass.language.substring(0, 2) : 'en';
    const t = eocTranslations[lang] || eocTranslations['en'];
    return t[key] || eocTranslations['en'][key] || key;
  }

  _storageGet(key, fallback) {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch (e) {
      return fallback;
    }
  }

  _storageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      // Fail silently if localStorage is inaccessible
    }
  }
}

class EnergyOrbitCard extends EnergyOrbitCardBase {
  static getConfigElement() {
    return document.createElement("energy-orbit-card-editor");
  }

  static getStubConfig() {
    return {
      grid_entity: "sensor.grid_power",
      battery_entities: [],
      battery_power_entities: [],
      solar_entities: [],
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._updating = false;
    this._batteryMode = 'percent'; 
    this._solarMode = 'total';
    this._elements = {};
  }

  setConfig(config) {
    if (!config.grid_entity) throw new Error('Grid Entity required');
    
    const colors = {};
    for (const [key, def] of Object.entries(eocDefaultColors)) {
      colors[key] = this._sanitizeColor(config.colors?.[key], def);
    }

    this.config = {
      ...config,
      battery_entities: (config.battery_entities || []).filter(e => e !== null),
      battery_power_entities: (config.battery_power_entities || []).filter(e => e !== null),
      solar_entities: (config.solar_entities || []).filter(e => e !== null),
      battery_max: this._sanitizeNumber(config.battery_max, 100),
      solar_max: this._sanitizeNumber(config.solar_max, 5000),
      grid_max: this._sanitizeNumber(config.grid_max, 6000),
      battery_power_max: this._sanitizeNumber(config.battery_power_max, 2400),
      battery_power_max_entity: config.battery_power_max_entity,
      bidirectional_mode: (config.bidirectional_mode === 'import_only' || config.bidirectional_mode === 'export_only' || config.bidirectional_mode === 'normal') ? 'normal' : 'bidirectional',
      battery_capacity_wh: this._sanitizeNumber(config.battery_capacity_wh, 1920),
      grid_warning_threshold: this._sanitizeNumber(config.grid_warning_threshold, 6000),
      grid_alert_threshold: this._sanitizeNumber(config.grid_alert_threshold, 9000),
      show_zendure_mode: config.show_zendure_mode !== false,
      show_tempo: config.show_tempo !== false,
      show_ring_labels: config.show_ring_labels === true,
      gauge_opacity: this._sanitizeNumber(config.gauge_opacity ?? 0.8, 0.8),
      padding_top: this._sanitizeNumber(config.padding_top ?? 16, 16),
      padding_bottom: this._sanitizeNumber(config.padding_bottom ?? 16, 16),
      enable_breathing: config.enable_breathing !== false,
      colors
    };
    this._batteryMode = this._storageGet(this._getStorageKey('battery_mode', this.config.grid_entity), 'percent');
    this._solarMode = this._storageGet(this._getStorageKey('solar_mode', this.config.grid_entity), 'total');
    if (this._rendered) {
      this._rendered = false;
      this._elements = {};
      if (this._hass) {
        this._render();
        this._rendered = true;
        this._updateContent();
      }
    }
  }

  _getStorageKey(suffix, gridEntity) {
    const base = gridEntity || this.config?.grid_entity || 'default';
    return `eoc_${base.replace(/\./g, '_')}_${suffix}`;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._rendered || this._lastLang !== hass.language) {
      this._lastLang = hass.language;
      this._render();
      this._rendered = true;
    }
    if (!this._updating) {
      this._updating = true;
      requestAnimationFrame(() => {
        this._updateContent();
        this._updating = false;
      });
    }
  }

  _toggleBatteryMode() {
    if (this._batteryMode === 'percent') this._batteryMode = 'power';
    else if (this._batteryMode === 'power') this._batteryMode = 'minimal';
    else this._batteryMode = 'percent';
    
    this._storageSet(this._getStorageKey('battery_mode'), this._batteryMode);
    this._updateContent();
  }

  _toggleSolarMode() {
    this._solarMode = this._solarMode === 'total' ? 'detail' : 'total';
    this._storageSet(this._getStorageKey('solar_mode'), this._solarMode);
    this._updateContent();
  }

  _setZendureMode(e) {
      if(!this.config.zendure_mode_entity) return;
      this._hass.callService('select', 'select_option', {
          entity_id: this.config.zendure_mode_entity,
          option: e.target.value
      });
  }

  _navigateToTempo() {
      if(this.config.tempo_today_entity) {
          const event = new Event("hass-more-info", { bubbles: true, composed: true });
          event.detail = { entityId: this.config.tempo_today_entity };
          this.dispatchEvent(event);
      }
  }

  _getEntityValue(entityId) {
    if (!this._hass || !entityId) return 0;
    const state = this._hass.states[entityId];
    return state ? parseFloat(state.state) || 0 : 0;
  }

  _getEntityState(entityId) {
    if (!this._hass || !entityId) return null;
    return this._hass.states[entityId]?.state || null;
  }

  _getEntityFriendlyName(entityId) {
      if (!this._hass || !entityId) return entityId;
      return this._hass.states[entityId]?.attributes?.friendly_name || entityId;
  }

  _getBatteryOperationLabel() {
    if (!this.config.operation_state_entity) return this._t('battery');
    const stateObj = this._hass.states[this.config.operation_state_entity];
    if (!stateObj) return this._t('battery');
    const state = stateObj.state;
    const lowerState = state.toLowerCase();
    if (state === '1' || lowerState === 'charging') return this._t('charging');
    if (state === '2' || lowerState === 'discharging') return this._t('discharging');
    if (state === '0' || lowerState === 'idle') return this._t('standby');
    if (state === '3' || lowerState === 'off') return this._t('off');
    return this._t('battery');
  }

  _getBatteryLevel() {
    if (this.config.battery_entities.length > 0) {
      return this.config.battery_entities.reduce((acc, e) => acc + this._getEntityValue(e), 0) / this.config.battery_entities.length;
    }
    return 0;
  }

  _getBatteryPower() {
    return this.config.battery_power_entities.reduce((acc, e) => acc + this._getEntityValue(e), 0);
  }

  _getSolarProduction() {
    return this.config.solar_entities.reduce((acc, e) => acc + this._getEntityValue(e), 0);
  }

  _getMdiPath(icon) {
    return eocIcons[icon] || eocIcons['grid'];
  }

  _cacheElements() {
    this._elements = {};
    this.shadowRoot.querySelectorAll('[id]').forEach(el => {
      this._elements[el.id] = el;
    });
  }

  _render() {
        const gridIconPath = this._getMdiPath('grid');
    const batteryIconPath = this._getMdiPath('battery');
    const c = this.config.colors;

    this.shadowRoot.innerHTML = `
      <style>
        * { box-sizing: border-box; }
        :host { display: block; }
        ha-card {
          background: var(--ha-card-background, var(--card-background-color, #1c2b3a));
          border-radius: 16px; 
          display: flex;
          flex-direction: column;
          padding: 0 !important;
          position: relative; overflow: hidden; z-index: 1;
          box-shadow: var(--ha-card-box-shadow, 0 4px 16px rgba(0,0,0,0.2));
          height: auto;
        }

        .card-container { 
          display: flex;
          flex-direction: column;
          padding: var(--card-padding-top, 16px) 16px var(--card-padding-bottom, 16px) 16px;
          width: 100%;
          flex: 1 0 auto;
        }

        .content-wrapper {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin: 28px 0; /* Safety margin for gauge and rounded corners, matches visual top space */
        }

        .main-layout { display: grid; grid-template-columns: 1fr; position: relative; align-items: center; }
        .stats-col { 
            display: flex; flex-direction: column; gap: 10px; z-index: 2; position: relative; padding-top: 0; 
            -webkit-mask-image: radial-gradient(circle at var(--gauge-hole-x, 50%) 50%, transparent 100px, black 101px);
            mask-image: radial-gradient(circle at var(--gauge-hole-x, 50%) 50%, transparent 100px, black 101px);
        }
        .gauge-col { display: flex; justify-content: center; align-items: center; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 10; pointer-events: none; width: 100%; height: 100%; }

        @media (max-width: 500px) {
          .card-container { padding: 8px 12px 12px 12px !important; }
          .content-wrapper { margin: 16px 0; gap: 8px; }
          .main-layout { min-height: 220px !important; }
          .stats-col { width: 50% !important; --gauge-hole-x: 150%; }
          .gauge-col { left: 75% !important; }
          .gauge-wrapper { width: 220px !important; height: 220px !important; }
          .stat-label { display: none !important; }
          
          .stat-content { flex-direction: column; align-items: flex-start !important; justify-content: center; gap: 0 !important; }
          .stat-right-info { position: static !important; align-items: flex-start !important; text-align: left !important; width: 100%; }
          .stat-subtext { font-size: 0.6em !important; text-align: left !important; }
          .solar-details { font-size: 0.6em !important; margin-top: 2px !important; min-width: 0 !important; width: 100%; }
          
          .zendure-mode { margin-top: 0 !important; }
          .tempo-container { margin-top: 0 !important; padding-top: 4px !important; }
        }

        .stat-item {
          background: var(--input-fill-color, rgba(128, 128, 128, 0.1));
          border-radius: 12px; padding: 8px 12px; display: flex; align-items: center; gap: 10px;
          border: 1px solid var(--divider-color, rgba(255,255,255,0.12));
          transition: all 0.3s ease; position: relative; min-height: 54px;
        }
        .stat-item.clickable { cursor: pointer; }
        /* ROUNDED BAR */
        .stat-item::before { 
            content: ''; position: absolute; top: 8px; left: 0; bottom: 8px; width: 4px; 
            background: var(--stat-color); opacity: 1; border-top-right-radius: 4px; border-bottom-right-radius: 4px; 
        }

        @keyframes breathe {
            0% { box-shadow: 0 0 0 0 rgba(var(--halo-rgb), 0.1); }
            50% { box-shadow: 0 0 15px 4px rgba(var(--halo-rgb), var(--halo-intensity)); }
            100% { box-shadow: 0 0 0 0 rgba(var(--halo-rgb), 0.1); }
        }

        .stat-icon {
            width: 28px; height: 28px; border-radius: 8px; display: flex; align-items: center; justify-content: center;
            background: var(--stat-bg); flex-shrink: 0; position: relative; transition: box-shadow 0.3s ease;
        }
        .stat-icon.breathing { animation: breathe 3s ease-in-out infinite; }
        .stat-icon svg { width: 16px; height: 16px; z-index: 1; }

        .stat-content { flex: 1; display: flex; align-items: center; gap: 10px; justify-content: space-between; overflow: hidden; }
        .stat-main-line { display: flex; align-items: center; gap: 5px; white-space: nowrap; flex-shrink: 0; line-height: 1.1; }
        .stat-value { font-size: 1.2em; font-weight: 700; color: var(--stat-color); }
        .stat-unit { font-size: 0.8em; opacity: 0.7; }
        
        .stat-right-info {
            display: flex; flex-direction: column; justify-content: center; align-items: flex-end;
            gap: 4px; text-align: right; flex: 1;
        }
        .stat-right-info:empty { display: none; }
        .stat-label { font-size: 0.7em; opacity: 0.5; text-transform: uppercase; }
        .stat-subtext { 
            font-size: 0.7em; opacity: 0.6; white-space: nowrap; 
            pointer-events: none;
        }
        .stat-subtext:empty { display: none; }

        .solar-details { margin-top: 4px; padding-top: 4px; border-top: 1px solid rgba(255,255,255,0.1); font-size: 0.8em; min-width: 100px; }
        .solar-detail-row { display: flex; justify-content: space-between; margin-bottom: 2px; }

        .gauge-wrapper { width: 240px; height: 240px; position: relative; filter: drop-shadow(0 8px 24px var(--ha-card-box-shadow, rgba(0,0,0,0.2))); transition: all 0.3s ease; }
        .gauge-track { fill: none; stroke: var(--divider-color, rgba(150, 150, 150, 0.2)); stroke-linecap: round; }
        .gauge-progress { fill: none; stroke-linecap: round; transition: stroke-dashoffset 0.8s ease, stroke 0.3s ease; opacity: var(--gauge-opacity); }

        .center-content {
          position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
          text-align: center; color: var(--primary-text-color, #fff);
          background: var(--card-background-color, var(--ha-card-background, #1c2b3a));
          border-radius: 50%; width: 85px; height: 85px;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          z-index: 20; box-shadow: var(--ha-card-box-shadow, 0 4px 16px rgba(0,0,0,0.2));
          transition: all 0.3s ease;
        }
        .grid-value { font-size: 2em; font-weight: 700; line-height: 1; letter-spacing: -1px; }
        .grid-value.positive { color: ${c.grid_import}; }
        .grid-value.negative { color: ${c.grid_export}; }
        .grid-value.warning { color: #f1c40f; }
        .grid-value.alert { color: #e74c3c; animation: pulse 1s infinite; }
        @keyframes pulse { 50% { opacity: 0.5; } }

        .zendure-mode { margin-top: 0; display: flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.05); padding: 8px 12px; border-radius: 8px; }
        .zendure-select { background: transparent; border: none; color: inherit; width: 100%; outline: none; font-size: 0.85em; font-weight:600; cursor: pointer; }
        .zendure-select option { background: #333; color: #fff; }

        .tempo-container { display: flex; gap: 8px; margin-top: 0; cursor: pointer; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 8px; }
        .tempo-day { flex: 1; display: flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.05); padding: 8px 12px; border-radius: 8px; }
        .tempo-indicator { width: 14px; height: 14px; border-radius: 50%; box-shadow: 0 0 10px currentColor; border: 2px solid rgba(255,255,255,0.2); }
      </style>

      <ha-card style="--gauge-opacity: ${this.config.gauge_opacity}; --card-padding-top: ${this.config.padding_top}px; --card-padding-bottom: ${this.config.padding_bottom}px;">
        <div class="card-container">
          <div class="content-wrapper">
            <div class="main-layout">
              <div class="stats-col" id="stats-grid">
                  <div class="stat-item" id="grid-stat" style="--stat-color: ${c.grid_import}; --stat-bg: ${c.grid_import}26;">
                    <div class="stat-icon"><svg viewBox="0 0 24 24" fill="${c.grid_import}" id="grid-icon"><path d="${gridIconPath}"/></svg></div>
                    <div class="stat-content">
                      <div class="stat-main-line"><span class="stat-value" id="grid-stat-value">--</span><span class="stat-unit">W</span></div>
                      <div class="stat-right-info">
                          <div class="stat-label">${this._t('network')}</div>
                      </div>
                    </div>
                  </div>
                  <div class="stat-item clickable" id="battery-stat-item" style="--stat-color: ${c.battery}; --stat-bg: ${c.battery}26;">
                    <div class="stat-icon" id="battery-icon-wrapper" style="--halo-rgb: 255,107,53;"><svg viewBox="0 0 24 24" fill="${c.battery}" id="battery-icon-svg"><path d="${batteryIconPath}"/></svg></div>
                    <div class="stat-content">
                      <div class="stat-main-line"><span class="stat-value" id="battery-value">--</span><span class="stat-unit" id="battery-unit">%</span></div>
                      <div class="stat-right-info">
                          <div class="stat-label" id="battery-label">${this._t('battery')}</div>
                          <div class="stat-subtext" id="battery-autonomy"></div>
                      </div>
                    </div>
                  </div>
                  <div class="stat-item clickable" id="solar-stat-item" style="--stat-color: ${c.solar}; --stat-bg: ${c.solar}26;">
                    <div class="stat-icon breathing" id="solar-icon-wrapper" style="--halo-rgb: 255,215,0;"><svg viewBox="0 0 24 24" fill="${c.solar}"><path d="${this._getMdiPath('solar')}"/></svg></div>
                    <div class="stat-content">
                      <div class="stat-main-line"><span class="stat-value" id="solar-value">--</span><span class="stat-unit">W</span></div>
                      <div class="stat-right-info">
                          <div class="stat-label">${this._t('production')}</div>
                          <div id="solar-details-container" class="solar-details" style="display: none;"></div>
                      </div>
                    </div>
                  </div>
              </div>

              <!-- TIGHTER GAUGE SVG WITH CLIP FIX -->
              <div class="gauge-col">
                 <div class="gauge-wrapper">
                    <svg viewBox="-10 -10 220 220">
                       <defs>
                         <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${c.grid_import}"/><stop offset="100%" style="stop-color:${c.grid_import}aa"/></linearGradient>
                         <linearGradient id="gridInjectionGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${c.grid_export}"/><stop offset="100%" style="stop-color:${c.grid_export}aa"/></linearGradient>
                         <linearGradient id="batteryGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${c.battery}"/><stop offset="100%" style="stop-color:${c.battery}aa"/></linearGradient>
                         <linearGradient id="solarGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${c.solar}"/><stop offset="100%" style="stop-color:${c.solar}aa"/></linearGradient>
                         <linearGradient id="batteryChargingGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${c.battery_charge}"/><stop offset="100%" style="stop-color:${c.battery_charge}aa"/></linearGradient>
                         <linearGradient id="batteryDischargingGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${c.battery_discharge}"/><stop offset="100%" style="stop-color:${c.battery_discharge}aa"/></linearGradient>
                         <filter id="glow"><feGaussianBlur stdDeviation="2" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                         ${this.config.show_ring_labels ? `
                           <path id="path-battery-level" d="M 100, 188 A 88,88 0 1,1 100, 12 A 88,88 0 1,1 100, 188" />
                           <path id="path-grid" d="M 100, 172 A 72,72 0 1,1 100, 28 A 72,72 0 1,1 100, 172" />
                           <path id="path-battery-power" d="M 100, 163 A 63,63 0 1,1 100, 37 A 63,63 0 1,1 100, 163" />
                           <path id="path-solar" d="M 100, 154 A 54,54 0 1,1 100, 46 A 54,54 0 1,1 100, 154" />
                         ` : ''}
                       </defs>

                       ${this.config.show_ring_labels ? `
                         <style>
                           .ring-label { font-size: 6px; font-weight: 900; fill: #fff; text-transform: uppercase; pointer-events: none; letter-spacing: 0.5px; opacity: 0.9; dominant-baseline: middle; }
                         </style>
                       ` : ''}

                       <!-- Battery Level (Outer) - r=88 -->
                       <circle class="gauge-track" cx="100" cy="100" r="88" stroke-width="10" transform="rotate(-90 100 100)" />
                       <circle class="gauge-progress" cx="100" cy="100" r="88" id="battery-level-gauge" transform="rotate(-90 100 100)" stroke="url(#batteryGradient)" stroke-width="10" filter="url(#glow)"/>

                       <!-- Grid - r=72 -->
                       <circle class="gauge-track" cx="100" cy="100" r="72" stroke-width="8" transform="rotate(-90 100 100)" />
                       <circle class="gauge-progress" cx="100" cy="100" r="72" id="grid-gauge" transform="rotate(-90 100 100)" stroke="url(#gridGradient)" stroke-width="8" filter="url(#glow)"/>

                       <!-- Battery Power - r=63 -->
                       <circle class="gauge-track" cx="100" cy="100" r="63" stroke-width="8" transform="rotate(-90 100 100)" />
                       <circle class="gauge-progress" cx="100" cy="100" r="63" id="battery-power-gauge" transform="rotate(-90 100 100)" stroke="url(#batteryDischargingGradient)" stroke-width="8" filter="url(#glow)"/>

                       <!-- Solar (Inner) - r=54 -->
                       <circle class="gauge-track" cx="100" cy="100" r="54" stroke-width="8" transform="rotate(-90 100 100)" />
                       <circle class="gauge-progress" cx="100" cy="100" r="54" id="solar-gauge" transform="rotate(-90 100 100)" stroke="url(#solarGradient)" stroke-width="8" filter="url(#glow)"/>

                       ${this.config.show_ring_labels ? `
                         <text id="label-battery-level" class="ring-label" dy="1.8"><textPath href="#path-battery-level" startOffset="48%">${this._t('battery')}</textPath></text>
                         <text id="label-grid" class="ring-label" dy="1.8"><textPath href="#path-grid" startOffset="48%">${this._t('network')}</textPath></text>
                         <text id="label-battery-power" class="ring-label" dy="1.8"><textPath href="#path-battery-power" startOffset="48%">${this._t('battery')}</textPath></text>
                         <text id="label-solar" class="ring-label" dy="1.8"><textPath href="#path-solar" startOffset="48%">${this._t('production')}</textPath></text>
                       ` : ''}
                    </svg>
                    <div class="center-content">
                       <div class="grid-value" id="center-value">--</div><div class="grid-unit" id="center-unit">W</div>
                    </div>
                 </div>
              </div>
            </div>

            ${this.config.show_zendure_mode && this.config.zendure_mode_entity ? `
              <div class="zendure-mode">
                <svg viewBox="0 0 24 24" style="width:20px;height:20px;flex-shrink:0;"><path d="${this._getMdiPath('zendure')}" fill="currentColor"/></svg>
                <select class="zendure-select" id="zendure-selector"><option value="auto">${this._t('loading')}</option></select>
              </div>
            ` : ''}

            ${this.config.show_tempo ? `
              <div class="tempo-container" id="tempo-container">
                ${this.config.tempo_today_entity ? `<div class="tempo-day" style="justify-content:flex-end"><span style="font-size:0.7em;opacity:0.6;text-transform:uppercase">${this._t('today')}</span><div class="tempo-indicator" id="tempo-today-indicator"></div></div>` : ''}
                ${this.config.tempo_tomorrow_entity ? `<div class="tempo-day"><div class="tempo-indicator" id="tempo-tomorrow-indicator"></div><span style="font-size:0.7em;opacity:0.6;text-transform:uppercase">${this._t('tomorrow')}</span></div>` : ''}
              </div>
            ` : ''}
          </div>
        </div>
      </ha-card>
    `;

    this._cacheElements();
    this._setupListeners();
    this._updateContent();
  }

  _setupListeners() {
      this._elements['battery-stat-item']?.addEventListener('click', () => this._toggleBatteryMode());
      this._elements['solar-stat-item']?.addEventListener('click', () => this._toggleSolarMode());
      this._elements['tempo-container']?.addEventListener('click', () => this._navigateToTempo());
      const zendureSelect = this._elements['zendure-selector'];
      if(zendureSelect) {
          const options = [
              {v: 'smart', l: 'Auto (Smart)'}, {v: 'manual', l: 'Manuel'},
              {v: 'smart_discharging', l: this._t('z_discharge')}, {v: 'smart_charging', l: this._t('z_charge')},
              {v: 'off', l: this._t('z_off')}
          ];
          zendureSelect.innerHTML = '';
          options.forEach(o => {
              const opt = document.createElement('option');
              opt.value = o.v;
              opt.textContent = o.l;
              zendureSelect.appendChild(opt);
          });
          zendureSelect.addEventListener('change', (e) => this._setZendureMode(e));
      }
  }

  _updateContent() {
    if (!this._hass || !this.shadowRoot) return;

    // DATA
    const batteryPercent = this._getBatteryLevel();
    const batteryPower = this._getBatteryPower();
    const solar = this._getSolarProduction();
    
    // Battery Power Max Logic: Entity > Config > Default (2400)
    let batteryPowerMax = this.config.battery_power_max || 2400;
    if (this.config.battery_power_max_entity) {
        const dynamicMax = this._getEntityValue(this.config.battery_power_max_entity);
        if (dynamicMax > 0) batteryPowerMax = dynamicMax;
    }

    const grid = this._getEntityValue(this.config.grid_entity);
    const gridAbs = Math.abs(grid);
    const isInjection = grid < 0;
    const c = this.config.colors;

    // GRID
    const gridStatEl = this._elements['grid-stat'];
    const gridIconSvg = this._elements['grid-icon'];

    if (gridStatEl) {
      const color = isInjection ? c.grid_export : c.grid_import;
      gridStatEl.style.setProperty('--stat-color', color);
      gridStatEl.style.setProperty('--stat-bg', color + '26');
      if(gridIconSvg) {
        gridIconSvg.innerHTML = `<path d="${this._getMdiPath(isInjection ? 'grid-import' : 'grid')}"/>`;
        gridIconSvg.style.fill = color;
      }
    }
    const gridStatVal = this._elements['grid-stat-value'];
    if(gridStatVal) gridStatVal.textContent = Math.round(gridAbs);

    // CENTER VALUE
    const centerVal = this._elements['center-value'];
    if(centerVal) {
        centerVal.textContent = Math.round(gridAbs);
        centerVal.className = 'grid-value';
        centerVal.style.color = ''; // Reset inline color
        if (isInjection) centerVal.style.color = c.grid_export;
        else if (gridAbs > this.config.grid_alert_threshold) { centerVal.classList.add('alert'); centerVal.style.color = '#e74c3c'; }
        else if (gridAbs > this.config.grid_warning_threshold) { centerVal.classList.add('warning'); centerVal.style.color = '#f1c40f'; }
        else centerVal.style.color = c.grid_import;
    }

    // BATTERY
    const batLabelEl = this._elements['battery-label'];
    if (batLabelEl) batLabelEl.textContent = this._getBatteryOperationLabel();

    let isCharging = false;
    if (this.config.operation_state_entity && this._hass.states[this.config.operation_state_entity]) {
        const st = this._hass.states[this.config.operation_state_entity].state;
        isCharging = st === '1' || st.toLowerCase() === 'charging';
    } else {
        isCharging = batteryPower > 0;
    }

    const batStatItem = this._elements['battery-stat-item'];
    const batIconWrapper = this._elements['battery-icon-wrapper'];
    const batIconSvg = this._elements['battery-icon-svg'];

    if (batIconWrapper) {
      if (this.config.enable_breathing && Math.abs(batteryPower) > 50) {
        batIconWrapper.classList.add('breathing');
        const intensity = Math.min(0.8, Math.max(0.2, Math.abs(batteryPower) / batteryPowerMax));
        batIconWrapper.style.setProperty('--halo-intensity', intensity);
      } else {
        batIconWrapper.classList.remove('breathing');
      }
    }

    // Determine Battery Colors
    let bColor = c.battery;
    if (this._batteryMode !== 'percent') {
        bColor = isCharging ? c.battery_charge : c.battery_discharge;
    }

    if (batStatItem) {
        batStatItem.style.setProperty('--stat-color', bColor);
        batStatItem.style.setProperty('--stat-bg', bColor + '26');
    }
    if (batIconWrapper) {
        batIconWrapper.style.backgroundColor = bColor + '26';
        batIconWrapper.style.setProperty('--halo-rgb', this._hexToRgb(bColor));
    }
    if (batIconSvg) batIconSvg.setAttribute('fill', bColor);

    const batValEl = this._elements['battery-value'];
    const batUnitEl = this._elements['battery-unit'];
    if(batValEl) {
        if(this._batteryMode === 'power' || this._batteryMode === 'minimal') {
            batValEl.textContent = Math.abs(batteryPower).toFixed(0);
            batUnitEl.textContent = 'W';
        } else {
            batValEl.textContent = batteryPercent.toFixed(0);
            batUnitEl.textContent = '%';
        }
    }

    const batAutoEl = this._elements['battery-autonomy'];
    if (batAutoEl) {
        if (this._batteryMode === 'percent') {
            if (this.config.battery_capacity_wh && Math.abs(batteryPower) > 10) {
                let text = "";
                const capacity = this.config.battery_capacity_wh;
                if (isCharging) {
                    const remainingWh = capacity - (capacity * (batteryPercent / 100));
                    const hours = remainingWh / Math.abs(batteryPower);
                    if (hours < 48) text = `Fin: ${Math.floor(hours)}h${Math.round((hours % 1) * 60)}m`;
                } else {
                    const remainingWh = capacity * (batteryPercent / 100);
                    const hours = remainingWh / Math.abs(batteryPower);
                    if (hours < 48) text = `Temps: ${Math.floor(hours)}h${Math.round((hours % 1) * 60)}m`;
                }
                batAutoEl.textContent = text;
            } else {
                batAutoEl.textContent = "";
            }
        } else if (this._batteryMode === 'power') {
            const opState = this.config.operation_state_entity ? this._hass.states[this.config.operation_state_entity]?.state?.toLowerCase() : null;
            const isIdleOrOff = opState === '0' || opState === 'idle' || opState === '3' || opState === 'off' || opState === 'standby' || opState === 'waiting';

            if (isIdleOrOff || Math.abs(batteryPower) < 1) {
                batAutoEl.textContent = "";
            } else {
                const parts = [];
                this.config.battery_power_entities.forEach((e) => {
                    const v = this._getEntityValue(e);
                    parts.push(`${Math.round(Math.abs(v))}W`);
                });
                batAutoEl.textContent = parts.join(' + ');
            }
        } else {
            batAutoEl.textContent = "";
        }
    }

    const batIcon = batIconSvg?.querySelector('path');
    if(batIcon) batIcon.setAttribute('d', isCharging ? this._getMdiPath('battery-charging') : this._getMdiPath('battery'));

    // SOLAR
    const solValEl = this._elements['solar-value'];
    if(solValEl) solValEl.textContent = solar.toFixed(0);

    const solarIconWrapper = this._elements['solar-icon-wrapper'];
    if (solarIconWrapper) {
      if (this.config.enable_breathing && solar > 50) {
        solarIconWrapper.classList.add('breathing');
        const intensity = Math.min(0.8, Math.max(0.2, solar / this.config.solar_max));
        solarIconWrapper.style.setProperty('--halo-intensity', intensity);
      } else {
        solarIconWrapper.classList.remove('breathing');
      }
    }

    const solDetCont = this._elements['solar-details-container'];
    if(solDetCont) {
        if (this._solarMode === 'detail') {
            solDetCont.style.display = 'block'; 
            const ents = this.config.solar_entities;

            const frag = document.createDocumentFragment();
            ents.forEach(e => {
                let n = this._getEntityFriendlyName(e).replace(eocSolarProductionRegex, '').trim();
                if(n.length > 15) n = n.substring(0,15)+'.';

                const row = document.createElement('div');
                row.className = 'solar-detail-row';
                const nameSpan = document.createElement('span');
                nameSpan.textContent = n;
                const valueSpan = document.createElement('span');
                valueSpan.textContent = `${this._getEntityValue(e).toFixed(0)} `;
                const unitSpan = document.createElement('span');
                unitSpan.className = 'unit';
                unitSpan.textContent = 'W';
                valueSpan.appendChild(unitSpan);
                row.appendChild(nameSpan);
                row.appendChild(valueSpan);
                frag.appendChild(row);
            });
            solDetCont.innerHTML = '';
            solDetCont.appendChild(frag);
        } else {
            solDetCont.style.display = 'none';
        }
    }

    // GAUGES
    const signedBatteryPower = isCharging ? -Math.abs(batteryPower) : Math.abs(batteryPower);
    this._updateGauge('battery-level-gauge', Math.max(0, Math.min(100, batteryPercent)), 88);
    this._updateBidirectionalGauge('grid-gauge', grid, this.config.grid_max, 72, isInjection);
    this._updateBidirectionalGauge('battery-power-gauge', signedBatteryPower, batteryPowerMax, 63, !isCharging);
    this._updateGauge('solar-gauge', Math.min(100, (solar / this.config.solar_max)*100), 54);

    // DYNAMIC LABELS
    if (this.config.show_ring_labels) {
        const updateLabel = (id, text, isNegativeFlow) => {
            const el = this._elements[id];
            if (!el) return;
            const tp = el.querySelector('textPath');
            if (tp) tp.textContent = text;
            if (isNegativeFlow) {
                tp.setAttribute('startOffset', '51.5%');
                el.style.textAnchor = 'start';
            } else {
                tp.setAttribute('startOffset', '48.5%');
                el.style.textAnchor = 'end';
            }
        };

        let batteryLabel = this._getBatteryOperationLabel();
        if (batteryLabel === this._t('battery')) {
            batteryLabel = isCharging ? this._t('charging') : this._t('discharging');
        }

        updateLabel('label-battery-level', this._t('battery'), false);
        updateLabel('label-grid', grid >= 0 ? this._t('import') : this._t('export'), grid < 0);
        updateLabel('label-battery-power', batteryLabel, isCharging);
        updateLabel('label-solar', this._t('production'), false);
    }

    // TEMPO
    const tc = this.config.colors;
    const getTempoColor = (s) => {
        if(!s) return '#666666';
        const st = s.toLowerCase();
        const match = eocTempoKeywords.find(m => m.words.some(w => st.includes(w)));
        return match ? tc[match.key] : '#666666';
    };
    if(this.config.show_tempo) {
        const t1 = this._elements['tempo-today-indicator'];
        if(t1) t1.style.backgroundColor = getTempoColor(this._getEntityState(this.config.tempo_today_entity));
        const t2 = this._elements['tempo-tomorrow-indicator'];
        if(t2) t2.style.backgroundColor = getTempoColor(this._getEntityState(this.config.tempo_tomorrow_entity));
    }

    if(this.config.show_zendure_mode && this.config.zendure_mode_entity) {
         const currentMode = this._getEntityState(this.config.zendure_mode_entity);
         const sel = this._elements['zendure-selector'];
         if(sel && currentMode && sel.value !== currentMode) sel.value = currentMode;
    }
  }

  _sanitizeColor(color, fallback) {
    if (typeof color !== 'string') return fallback;
    // Allow: hex, rgb, rgba, hsl, hsla, var, and standard color names
    // Disallow: characters that could be used for XSS like <, >, ", ', ;, {, }
    if (eocSafeColorPattern.test(color)) {
      return color;
    }
    return fallback;
  }

  _sanitizeNumber(value, fallback) {
    const num = parseFloat(value);
    return isNaN(num) ? fallback : num;
  }

  _hexToRgb(hex) {
    if (typeof hex !== 'string') return '128,128,128';
    let result = eocFullHexRegex.exec(hex);
    if (result) {
      return `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`;
    }
    result = eocShorthandRegex.exec(hex);
    if (result) {
      return `${parseInt(result[1] + result[1], 16)},${parseInt(result[2] + result[2], 16)},${parseInt(result[3] + result[3], 16)}`;
    }
    return '128,128,128';
  }

  _updateGauge(id, percent, radius) {
    const el = this._elements[id];
    if (!el) return;
    const C = 2 * Math.PI * radius;
    const offset = C * (1 - percent / 100);
    el.style.strokeDasharray = `${C}`;
    el.style.strokeDashoffset = `${offset}`;
    el.setAttribute('stroke-linecap', 'round'); // Rounded ends
  }

  _updateBidirectionalGauge(id, value, max, radius, isNeg) {
    const el = this._elements[id];
    if (!el) return;
    const abs = Math.abs(value);
    const C = 2 * Math.PI * radius;
    const half = C / 2;
    const pct = Math.min(100, (abs / max) * 100);
    const arc = (half * pct) / 100;

    if (this.config.bidirectional_mode === 'bidirectional') {
        if (value === 0) { 
            el.style.strokeDasharray = `0 ${C}`; 
            el.style.strokeDashoffset = 0; 
        } else if (value > 0) { 
            // Clockwise from top
            el.style.strokeDasharray = `${arc} ${C - arc}`; 
            el.style.strokeDashoffset = 0; 
        } else { 
            // Counter-clockwise from top
            el.style.strokeDasharray = `${arc} ${C - arc}`; 
            el.style.strokeDashoffset = `${arc}`; 
        }
    } else {
        const arcUni = (C * pct) / 100;
        this._updateGauge(id, pct, radius);
    }
    let strokeUrl = '';
    const c = this.config.colors;
    if(id.includes('grid')) { strokeUrl = isNeg ? 'url(#gridInjectionGradient)' : 'url(#gridGradient)'; }
    else if(id.includes('battery-level')) { strokeUrl = 'url(#batteryGradient)'; }
    else if(id.includes('battery-power')) { strokeUrl = isNeg ? 'url(#batteryDischargingGradient)' : 'url(#batteryChargingGradient)'; }
    else if(id.includes('solar')) { strokeUrl = 'url(#solarGradient)'; }
    el.setAttribute('stroke', strokeUrl);
    el.setAttribute('stroke-linecap', 'round');
  }

  getCardSize() { return 3; }
}


class EnergyOrbitCardEditor extends EnergyOrbitCardBase {
  constructor() { super(); }

  _hexToRgbArray(hex) {
    if (typeof hex !== 'string') return undefined;
    const result = eocFullHexRegex.exec(hex) || eocShorthandRegex.exec(hex);
    if (!result) return undefined;
    const f = result[0].length <= 4 ? (c) => parseInt(c + c, 16) : (c) => parseInt(c, 16);
    return [f(result[1]), f(result[2]), f(result[3])];
  }

  _rgbArrayToHex(rgb) {
    if (!Array.isArray(rgb) || rgb.length < 3) return undefined;
    return '#' + rgb.slice(0, 3).map(c => Math.max(0, Math.min(255, Math.round(c))).toString(16).padStart(2, '0')).join('');
  }

  setConfig(config) {
    this._config = config;
    this.render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._lastLang !== hass.language) {
      this._lastLang = hass.language;
      if (this.form) {
        this.form.schema = this._getSchema();
        this.form.requestUpdate && this.form.requestUpdate();
      }
    }
    this.render();
  }

  _getSchema() {
    return [
      {
        type: 'expandable',
        title: this._t('header_entities'),
        schema: [
          { name: 'grid_entity', required: true, selector: { entity: { domain: 'sensor' } } },
          { name: 'battery_entities', selector: { entity: { domain: 'sensor', multiple: true } } },
          { name: 'battery_power_entities', selector: { entity: { domain: 'sensor', multiple: true } } },
          { name: 'solar_entities', selector: { entity: { domain: 'sensor', multiple: true } } },
          { name: 'operation_state_entity', selector: { entity: {} } },
          { name: 'zendure_mode_entity', selector: { entity: { domain: 'select' } } },
          { name: 'tempo_today_entity', selector: { entity: {} } },
          { name: 'tempo_tomorrow_entity', selector: { entity: {} } },
        ]
      },
      {
        type: 'expandable',
        title: this._t('header_settings'),
        schema: [
          { name: 'grid_max', selector: { number: { min: 100, step: 100, unit_of_measurement: 'W' } } },
          { name: 'solar_max', selector: { number: { min: 100, step: 100, unit_of_measurement: 'W' } } },
          { name: 'battery_max', selector: { number: { min: 1, step: 1, unit_of_measurement: '%' } } },
          { name: 'battery_capacity_wh', selector: { number: { min: 100, step: 100, unit_of_measurement: 'Wh' } } },
          { name: 'battery_power_max', selector: { number: { min: 100, step: 100, unit_of_measurement: 'W' } } },
          { name: 'battery_power_max_entity', selector: { entity: { domain: 'sensor' } } },
          { name: 'grid_warning_threshold', selector: { number: { min: 100, step: 100, unit_of_measurement: 'W' } } },
          { name: 'grid_alert_threshold', selector: { number: { min: 100, step: 100, unit_of_measurement: 'W' } } },
        ]
      },
      {
        type: 'expandable',
        title: this._t('header_display'),
        schema: [
          { name: 'bidirectional_mode', selector: { select: { options: [{label:this._t('opt_normal'), value:'normal'}, {label:this._t('opt_bidirectional'), value:'bidirectional'}] } } },
          { name: 'show_zendure_mode', selector: { boolean: {} } },
          { name: 'show_tempo', selector: { boolean: {} } },
          { name: 'show_ring_labels', selector: { boolean: {} } },
          { name: 'enable_breathing', selector: { boolean: {} } },
          { name: 'gauge_opacity', selector: { number: { min: 0, max: 1, step: 0.05, mode: 'slider' } } },
          { name: 'padding_top', selector: { number: { min: 0, max: 100, step: 1, unit_of_measurement: 'px' } } },
          { name: 'padding_bottom', selector: { number: { min: 0, max: 100, step: 1, unit_of_measurement: 'px' } } },
        ]
      },
      {
        type: 'expandable',
        title: this._t('header_colors'),
        schema: [
          { name: 'color_theme', selector: { select: { options: [
            ...Object.keys(eocColorThemes).map(k => ({ label: this._t(`theme_${k}`), value: k })),
            { label: this._t('theme_custom'), value: 'custom' }
          ] } } },
          { name: 'color_grid_import', selector: { color_rgb: {} } },
          { name: 'color_grid_export', selector: { color_rgb: {} } },
          { name: 'color_solar', selector: { color_rgb: {} } },
          { name: 'color_battery', selector: { color_rgb: {} } },
          { name: 'color_battery_charge', selector: { color_rgb: {} } },
          { name: 'color_battery_discharge', selector: { color_rgb: {} } },
          { name: 'color_tempo_blue', selector: { color_rgb: {} } },
          { name: 'color_tempo_white', selector: { color_rgb: {} } },
          { name: 'color_tempo_red', selector: { color_rgb: {} } },
        ]
      }
    ];
  }

  render() {
    if (!this._config || !this._hass) return;
    if (!this.form) {
      this.innerHTML = '';
      this.form = document.createElement('ha-form');
      this.form.addEventListener('value-changed', (ev) => {
        const val = ev.detail.value;
        const colorKeys = Object.keys(eocDefaultColors).map(k => `color_${k}`);
        const rest = {};
        let color_theme;
        for (const [k, v] of Object.entries(val)) {
          if (k === 'color_theme') color_theme = v;
          else if (!colorKeys.includes(k)) rest[k] = v;
        }
        let colors;
        const selectedTheme = color_theme || 'default';
        if (selectedTheme !== 'custom' && eocColorThemes[selectedTheme] &&
            selectedTheme !== (this._config.color_theme || 'default')) {
          colors = { ...eocColorThemes[selectedTheme] };
        } else {
          colors = { ...this._config.colors };
          for (const key of Object.keys(eocDefaultColors)) {
            const val = ev.detail.value[`color_${key}`];
            if (val !== undefined) colors[key] = this._rgbArrayToHex(val) || colors[key];
          }
        }
        this.dispatchEvent(new CustomEvent('config-changed', {
          detail: { config: { ...this._config, ...rest, color_theme: selectedTheme, colors } },
          bubbles: true,
          composed: true,
        }));
      });
      this.appendChild(this.form);
    }
    this.form.schema = this._getSchema();
    this.form.computeLabel = (schema) => {
      const labels = {
        grid_entity: this._t('editor_grid_entity'),
        battery_entities: this._t('editor_battery_entities'),
        battery_power_entities: this._t('editor_battery_power_entities'),
        battery_power_max_entity: this._t('editor_battery_power_max_entity'),
        solar_entities: this._t('editor_solar_entities'),
        operation_state_entity: this._t('editor_operation_state_entity'),
        zendure_mode_entity: this._t('editor_zendure_mode_entity'),
        tempo_today_entity: this._t('editor_tempo_today_entity'),
        tempo_tomorrow_entity: this._t('editor_tempo_tomorrow_entity'),
        grid_max: this._t('editor_grid_max'), solar_max: this._t('editor_solar_max'),
        battery_max: this._t('editor_battery_max'), 
        battery_power_max: this._t('editor_battery_power_max'),
        battery_capacity_wh: this._t('editor_battery_capacity_wh'),
        grid_warning_threshold: this._t('editor_grid_warning_threshold'),
        grid_alert_threshold: this._t('editor_grid_alert_threshold'),
        bidirectional_mode: this._t('editor_bidirectional_mode'),
        show_zendure_mode: this._t('editor_show_zendure_mode'),
        show_tempo: this._t('editor_show_tempo'),
        show_ring_labels: this._t('editor_show_ring_labels'),
        enable_breathing: this._t('editor_enable_breathing'),
        gauge_opacity: this._t('editor_gauge_opacity'),
        padding_top: this._t('editor_padding_top'),
        padding_bottom: this._t('editor_padding_bottom'),
        color_grid_import: this._t('editor_color_grid_import'),
        color_grid_export: this._t('editor_color_grid_export'),
        color_solar: this._t('editor_color_solar'),
        color_battery: this._t('editor_color_battery'),
        color_battery_charge: this._t('editor_color_battery_charge'),
        color_battery_discharge: this._t('editor_color_battery_discharge'),
        color_tempo_blue: this._t('editor_color_tempo_blue'),
        color_tempo_white: this._t('editor_color_tempo_white'),
        color_tempo_red: this._t('editor_color_tempo_red'),
        color_theme: this._t('editor_color_theme'),
      };
      return labels[schema.name] || schema.name;
    };
    this.form.hass = this._hass;
    const c = this._config.colors || {};
    const formData = { ...this._config, color_theme: this._config.color_theme || 'default' };
    for (const [key, def] of Object.entries(eocDefaultColors)) {
      formData[`color_${key}`] = this._hexToRgbArray(c[key] || def);
    }
    this.form.data = formData;
  }
}

customElements.define("energy-orbit-card-editor", EnergyOrbitCardEditor);
customElements.define("energy-orbit-card", EnergyOrbitCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "energy-orbit-card",
  name: "Energy Orbit Card",
  description: "Home energy monitoring card with concentric orbit rings",
  preview: true
});
