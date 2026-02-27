/**
 * ============================================
 * PROYECTO SEMANA 03 - SISTEMA DE GESTIÓN CON POO
 * Dominio: Tienda de Productos Orgánicos y Naturales 🌿
 * ============================================
 *
 * INSTRUCCIONES:
 * 1. Lee el README.md del proyecto para entender los requisitos
 * 2. Adapta TODAS las clases a tu dominio asignado por el instructor
 * 3. Usa características ES2023 de POO:
 *    - Clases con constructor
 *    - Campos privados (#)
 *    - Getters y setters
 *    - Herencia (extends, super)
 *    - Métodos estáticos
 *    - Static blocks
 * 4. Los comentarios deben estar en español
 * 5. La nomenclatura técnica (variables, funciones, clases) en inglés
 *
 * ============================================
 */

// ============================================
// TODO 1: CLASE BASE - NaturalProduct
// ============================================
/**
 * Clase base abstracta para todos los elementos del dominio.
 * Implementa encapsulación con campos privados.
 * Dominio: Tienda Orgánica → NaturalProduct
 */
class NaturalProduct {
  // Campos privados mínimos requeridos
  #id;
  #name;
  #active;
  #location;
  #dateCreated;

  /**
   * Constructor de la clase base
   * @param {string} name - Nombre del producto
   * @param {string} location - Ubicación en la tienda
   */
  constructor(name, location) {
    // Inicializa los campos privados
    this.#id = crypto.randomUUID();
    this.#name = name;
    this.#location = location;
    this.#active = true;
    this.#dateCreated = new Date().toISOString();
  }

  // ============================================
  // GETTERS - Acceso controlado a propiedades
  // ============================================

  /** Retorna el ID único del producto */
  get id() {
    return this.#id;
  }

  /** Retorna el nombre del producto */
  get name() {
    return this.#name;
  }

  /** Retorna si el producto está activo */
  get isActive() {
    return this.#active;
  }

  /** Retorna la ubicación del producto */
  get location() {
    return this.#location;
  }

  /** Retorna la fecha de creación */
  get dateCreated() {
    return this.#dateCreated;
  }

  // ============================================
  // SETTERS - Modificación controlada con validación
  // ============================================

  /**
   * Establece la ubicación con validación
   * @param {string} value - Nueva ubicación
   */
  set location(value) {
    if (!value || value.trim() === '') {
      throw new Error('La ubicación no puede estar vacía');
    }
    this.#location = value.trim();
  }

  // ============================================
  // MÉTODOS DE INSTANCIA
  // ============================================

  /**
   * Activa el producto
   * @returns {Object} Resultado de la operación
   */
  activate() {
    if (this.#active) {
      return { success: false, message: 'El producto ya está activo' };
    }
    this.#active = true;
    return { success: true, message: 'Producto activado correctamente' };
  }

  /**
   * Desactiva el producto
   * @returns {Object} Resultado de la operación
   */
  deactivate() {
    if (!this.#active) {
      return { success: false, message: 'El producto ya está inactivo' };
    }
    this.#active = false;
    return { success: true, message: 'Producto desactivado correctamente' };
  }

  /**
   * Método abstracto - DEBE ser sobrescrito en clases hijas
   * @returns {Object} Información del producto
   */
  getInfo() {
    throw new Error('El método getInfo() debe ser implementado en la clase hija');
  }

  /**
   * Retorna el tipo de producto (nombre de la clase)
   * @returns {string} Nombre del constructor
   */
  getType() {
    return this.constructor.name;
  }
}

// ============================================
// TODO 2: CLASES DERIVADAS - Tipos de Productos
// ============================================
/**
 * Se crean 3 clases que extienden NaturalProduct.
 * Cada una tiene campos privados específicos,
 * constructor con super(), getters e implementación de getInfo().
 */

// Primera clase derivada: Alimento Orgánico
class OrganicFood extends NaturalProduct {
  #category;    // categoría del alimento: fruta, verdura, cereal, etc.
  #expiryDate;  // fecha de vencimiento del producto
  #certified;   // si cuenta con certificación orgánica oficial

  constructor(name, location, category, expiryDate, certified) {
    super(name, location);
    this.#category = category;
    this.#expiryDate = expiryDate;
    this.#certified = certified;
  }

  // Getters
  get category()    { return this.#category;   }
  get expiryDate()  { return this.#expiryDate; }
  get isCertified() { return this.#certified;  }

  // Implementación de getInfo
  getInfo() {
    return {
      id: this.id,
      name: this.name,
      type: this.getType(),
      location: this.location,
      category: this.#category,
      expiryDate: this.#expiryDate,
      certified: this.#certified,
      active: this.isActive
    };
  }
}

// Segunda clase derivada: Suplemento Natural
class NaturalSupplement extends NaturalProduct {
  #benefit;  // beneficio principal: energía, inmunidad, digestión, etc.
  #format;   // formato de presentación: cápsula, polvo, tintura, aceite
  #dosage;   // dosis diaria recomendada

  constructor(name, location, benefit, format, dosage) {
    super(name, location);
    this.#benefit = benefit;
    this.#format  = format;
    this.#dosage  = dosage;
  }

  // Getters
  get benefit() { return this.#benefit; }
  get format()  { return this.#format;  }
  get dosage()  { return this.#dosage;  }

  // Implementación de getInfo
  getInfo() {
    return {
      id: this.id,
      name: this.name,
      type: this.getType(),
      location: this.location,
      benefit: this.#benefit,
      format: this.#format,
      dosage: this.#dosage,
      active: this.isActive
    };
  }
}

// Tercera clase derivada: Producto de Cuidado Personal Natural
class NaturalCare extends NaturalProduct {
  #skinType;    // tipo de piel al que está dirigido
  #ingredients; // ingredientes naturales principales
  #crueltyFree; // si es libre de pruebas en animales

  constructor(name, location, skinType, ingredients, crueltyFree) {
    super(name, location);
    this.#skinType    = skinType;
    this.#ingredients = ingredients;
    this.#crueltyFree = crueltyFree;
  }

  // Getters
  get skinType()     { return this.#skinType;    }
  get ingredients()  { return this.#ingredients; }
  get isCrueltyFree(){ return this.#crueltyFree; }

  // Implementación de getInfo
  getInfo() {
    return {
      id: this.id,
      name: this.name,
      type: this.getType(),
      location: this.location,
      skinType: this.#skinType,
      ingredients: this.#ingredients,
      crueltyFree: this.#crueltyFree,
      active: this.isActive
    };
  }
}

// ============================================
// TODO 3: CLASE PERSON - Base para usuarios
// ============================================
/**
 * Clase base para todos los usuarios del sistema.
 * Dominio: Tienda Orgánica → Customer (cliente), Supplier (proveedor)
 */
class Person {
  // Declara campos privados
  #id;
  #name;
  #email;
  #registrationDate;

  constructor(name, email) {
    // Inicializa los campos
    this.#id = crypto.randomUUID();
    this.#name = name;
    this.#email = email;
    this.#registrationDate = new Date().toISOString();
  }

  // Implementa getters
  get id()               { return this.#id;               }
  get name()             { return this.#name;             }
  get email()            { return this.#email;            }
  get registrationDate() { return this.#registrationDate; }

  // Implementa setter con validación de email
  set email(value) {
    // Valida formato de email usando regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      throw new Error('Formato de email inválido');
    }
    this.#email = value;
  }

  /**
   * Retorna la información básica del usuario
   */
  getInfo() {
    return {
      id: this.#id,
      name: this.#name,
      email: this.#email,
      registrationDate: this.#registrationDate
    };
  }
}

// ============================================
// TODO 4: CLASES DE ROLES - Usuarios especializados
// ============================================
/**
 * Se crean 2 clases que extienden Person con diferentes roles.
 */

// Primer rol: Cliente de la tienda orgánica
class Customer extends Person {
  #membershipType; // tipo de membresía: básico, premium
  #purchaseCount;  // cantidad de compras realizadas

  constructor(name, email, membershipType) {
    super(name, email);
    this.#membershipType = membershipType;
    this.#purchaseCount  = 0;
  }

  // Registra una compra del cliente
  recordPurchase() {
    this.#purchaseCount++;
  }

  get membershipType() { return this.#membershipType; }
  get purchaseCount()  { return this.#purchaseCount;  }
}

// Segundo rol: Proveedor de productos orgánicos
class Supplier extends Person {
  #company;   // nombre de la empresa proveedora
  #certified; // si la empresa tiene certificación orgánica

  constructor(name, email, company, certified) {
    super(name, email);
    this.#company   = company;
    this.#certified = certified;
  }

  get company()     { return this.#company;   }
  get isCertified() { return this.#certified; }
}

// ============================================
// TODO 5: CLASE PRINCIPAL DEL SISTEMA
// ============================================
/**
 * Clase principal que gestiona todos los productos y usuarios.
 * Utiliza static blocks para configuración inicial.
 * Dominio: Tienda Orgánica → OrganicStore
 */
class MainSystem {
  // Campos privados para almacenar datos
  #items = [];
  #users = [];
  #transactions = [];

  // Implementa un static block para configuración
  static {
    // Este bloque se ejecuta cuando la clase se carga
    this.VERSION     = '1.0.0';
    this.MAX_ITEMS   = 1000;
    this.SYSTEM_NAME = 'Tienda Verde Natural';
    console.log(`Sistema ${this.SYSTEM_NAME} v${this.VERSION} cargado`);
  }

  // Implementa métodos estáticos de utilidad
  /**
   * Valida si un ID tiene formato correcto
   * @param {string} id - ID a validar
   * @returns {boolean} Si es válido
   */
  static isValidId(id) {
    return typeof id === 'string' && id.length > 0;
  }

  /**
   * Genera un ID único
   * @returns {string} ID único
   */
  static generateId() {
    return crypto.randomUUID();
  }

  // ============================================
  // MÉTODOS CRUD PARA ITEMS
  // ============================================

  /**
   * Agrega un nuevo producto al sistema
   * @param {NaturalProduct} item - Producto a agregar
   * @returns {Object} Resultado de la operación
   */
  addItem(item) {
    // Implementa la adición con validación
    if (!(item instanceof NaturalProduct)) {
      return { success: false, message: 'El item debe ser instancia de NaturalProduct' };
    }
    if (this.#items.length >= MainSystem.MAX_ITEMS) {
      return { success: false, message: 'Límite de items alcanzado' };
    }
    this.#items.push(item);
    // Registra la transacción de ingreso al inventario
    this.#transactions.push({
      id: crypto.randomUUID(),
      type: 'INGRESO',
      itemName: item.name,
      itemType: item.getType(),
      date: new Date().toISOString()
    });
    return { success: true, message: 'Item agregado correctamente', item };
  }

  /**
   * Elimina un producto por su ID
   * @param {string} id - ID del producto a eliminar
   * @returns {Object} Resultado de la operación
   */
  removeItem(id) {
    // Implementa la eliminación
    const index = this.#items.findIndex(item => item.id === id);
    if (index === -1) {
      return { success: false, message: 'Item no encontrado' };
    }
    const removed = this.#items.splice(index, 1)[0];
    // Registra la transacción de retiro del inventario
    this.#transactions.push({
      id: crypto.randomUUID(),
      type: 'RETIRO',
      itemName: removed.name,
      itemType: removed.getType(),
      date: new Date().toISOString()
    });
    return { success: true, message: 'Item eliminado', item: removed };
  }

  /**
   * Busca un producto por su ID
   * @param {string} id - ID del producto
   * @returns {NaturalProduct|null} Producto encontrado o null
   */
  findItem(id) {
    // Implementa la búsqueda
    return this.#items.find(item => item.id === id) ?? null;
  }

  /**
   * Retorna todos los productos
   * @returns {Array} Copia del array de productos
   */
  getAllItems() {
    // Retorna copia para evitar mutación directa
    return [...this.#items];
  }

  // ============================================
  // MÉTODOS DE BÚSQUEDA Y FILTRADO
  // ============================================

  /**
   * Busca productos por nombre
   * @param {string} query - Texto a buscar
   * @returns {Array} Productos que coinciden
   */
  searchByName(query) {
    // Implementa búsqueda case-insensitive
    const searchTerm = query.toLowerCase();
    return this.#items.filter(item =>
      item.name.toLowerCase().includes(searchTerm)
    );
  }

  /**
   * Filtra productos por tipo (clase)
   * @param {string} type - Nombre de la clase
   * @returns {Array} Productos del tipo especificado
   */
  filterByType(type) {
    // Implementa el filtro por tipo
    return this.#items.filter(item => item.getType() === type);
  }

  /**
   * Filtra productos por estado activo
   * @param {boolean} active - Estado a filtrar
   * @returns {Array} Productos con el estado especificado
   */
  filterByStatus(active) {
    // Implementa el filtro por estado
    return this.#items.filter(item => item.isActive === active);
  }

  // ============================================
  // MÉTODOS DE ESTADÍSTICAS
  // ============================================

  /**
   * Calcula estadísticas del sistema
   * @returns {Object} Estadísticas
   */
  getStats() {
    // Implementa el cálculo de estadísticas usando reduce
    const total    = this.#items.length;
    const active   = this.#items.filter(item => item.isActive).length;
    const inactive = total - active;

    // Contar por tipo usando reduce
    const byType = this.#items.reduce((acc, item) => {
      const type = item.getType();
      acc[type] = (acc[type] ?? 0) + 1;
      return acc;
    }, {});

    return {
      total,
      active,
      inactive,
      byType,
      users: this.#users.length
    };
  }

  // ============================================
  // MÉTODOS PARA USUARIOS
  // ============================================

  /**
   * Registra un nuevo usuario
   * @param {Person} user - Usuario a registrar
   */
  addUser(user) {
    // Implementa el registro de usuario
    if (!(user instanceof Person)) {
      return { success: false, message: 'Debe ser instancia de Person' };
    }
    this.#users.push(user);
    return { success: true, message: 'Usuario registrado' };
  }

  /**
   * Busca un usuario por email
   * @param {string} email - Email del usuario
   * @returns {Person|null} Usuario encontrado o null
   */
  findUserByEmail(email) {
    return this.#users.find(user => user.email === email) ?? null;
  }

  getAllUsers() {
    return [...this.#users];
  }

  getAllTransactions() {
    return [...this.#transactions];
  }
}

// ============================================
// TODO 6: INSTANCIA DEL SISTEMA Y DATOS DE PRUEBA
// ============================================

// Crea la instancia principal del sistema
const system = new MainSystem();

// Crea algunos productos de prueba de diferentes tipos
const manzana   = new OrganicFood('Manzana Fuji Orgánica', 'Refrigerador A1', 'Fruta',   '2026-03-10', true);
const arroz     = new OrganicFood('Arroz Integral Bio',    'Estante B3',      'Cereal',  '2026-12-01', true);
const espinaca  = new OrganicFood('Espinaca Baby',         'Refrigerador C1', 'Verdura', '2026-03-02', true);
const spirulina = new NaturalSupplement('Espirulina Premium',    'Estante S1', 'Energía y proteína', 'Polvo',   '5g / día');
const curcuma   = new NaturalSupplement('Cúrcuma con Pimienta',  'Estante S2', 'Antiinflamatorio',   'Cápsula', '2 cápsulas / día');
const argan     = new NaturalCare('Aceite de Argán',  'Estante C2', 'Todo tipo', 'Argán puro, vitamina E',  true);
const karite    = new NaturalCare('Jabón de Karité',  'Estante C1', 'Seca',      'Karité, lavanda, avena', true);

system.addItem(manzana);
system.addItem(arroz);
system.addItem(espinaca);
system.addItem(spirulina);
system.addItem(curcuma);
system.addItem(argan);
system.addItem(karite);

// Usuarios de prueba
system.addUser(new Customer('Ana López',     'ana@email.com',          'premium'));
system.addUser(new Customer('Carlos Ruiz',   'carlos@email.com',       'básico'));
system.addUser(new Supplier('BioVerde S.A.', 'contacto@bioverde.com',  'BioVerde S.A.', true));

// ============================================
// TODO 7: REFERENCIAS AL DOM
// ============================================

// Obtén referencias a los elementos del DOM
const itemForm    = document.getElementById('item-form');
const itemList    = document.getElementById('item-list');
const emptyState  = document.getElementById('empty-state');
const filterType  = document.getElementById('filter-type');
const filterStatus = document.getElementById('filter-status');
const searchInput = document.getElementById('search-input');

// Referencias adicionales para usuarios, transacciones y modales
const userList        = document.getElementById('user-list');
const transactionList = document.getElementById('transaction-list');
const addItemBtn      = document.getElementById('add-item-btn');
const addUserBtn      = document.getElementById('add-user-btn');
const itemModal       = document.getElementById('item-modal');
const userModal       = document.getElementById('user-modal');
const userForm        = document.getElementById('user-form');
const itemTypeSelect  = document.getElementById('item-type');
const dynamicFields   = document.getElementById('dynamic-fields');

// ============================================
// TODO 8: FUNCIONES DE RENDERIZADO
// ============================================

// Configuración visual por tipo de producto
const typeConfig = {
  OrganicFood:       { label: 'Alimento',   emoji: '🥦', cssClass: 'book'     },
  NaturalSupplement: { label: 'Suplemento', emoji: '💊', cssClass: 'magazine' },
  NaturalCare:       { label: 'Cuidado',    emoji: '🧴', cssClass: 'dvd'      }
};

/**
 * Renderiza un producto individual
 * @param {NaturalProduct} item - Producto a renderizar
 * @returns {string} HTML del producto
 */
const renderItem = item => {
  // Implementa usando template literals
  const info = item.getInfo();
  const cfg  = typeConfig[item.getType()] || { label: item.getType(), emoji: '📦', cssClass: 'book' };

  // Construye detalles según el tipo específico de producto
  let extraDetails = '';
  if (item instanceof OrganicFood) {
    extraDetails = `
      <p>Categoría: ${item.category}</p>
      <p>Vence: ${item.expiryDate}</p>
      <p>${item.isCertified ? '✅ Certificado orgánico' : '⚠️ Sin certificación'}</p>`;
  } else if (item instanceof NaturalSupplement) {
    extraDetails = `
      <p>Beneficio: ${item.benefit}</p>
      <p>Formato: ${item.format}</p>
      <p>Dosis: ${item.dosage}</p>`;
  } else if (item instanceof NaturalCare) {
    extraDetails = `
      <p>Tipo de piel: ${item.skinType}</p>
      <p>Ingredientes: ${item.ingredients}</p>
      <p>${item.isCrueltyFree ? '🐰 Cruelty-Free' : ''}</p>`;
  }

  return `
    <div class="item-card" data-id="${item.id}">
      <div class="item-card-header">
        <span class="item-type ${cfg.cssClass}">${cfg.emoji} ${cfg.label}</span>
        <span class="availability-badge ${item.isActive ? 'available' : 'borrowed'}">
          ${item.isActive ? 'Disponible' : 'Inactivo'}
        </span>
      </div>
      <div class="item-title">${item.name}</div>
      <div class="item-author">📍 ${item.location}</div>
      <div class="item-details">${extraDetails}</div>
      <div class="item-actions">
        <button class="btn btn-small ${item.isActive ? 'btn-warning' : 'btn-success'} btn-toggle" data-id="${item.id}">
          ${item.isActive ? 'Desactivar' : 'Activar'}
        </button>
        <button class="btn btn-small btn-danger btn-delete" data-id="${item.id}">Eliminar</button>
      </div>
    </div>
  `;
};

/**
 * Renderiza la lista completa de productos
 * @param {Array} items - Array de productos
 */
const renderItems = (items = []) => {
  // Implementa el renderizado de la lista
  if (items.length === 0) {
    itemList.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }
  emptyState.style.display = 'none';
  itemList.innerHTML = items.map(renderItem).join('');
};

/**
 * Renderiza las estadísticas
 * @param {Object} stats - Objeto de estadísticas
 */
const renderStats = stats => {
  // Actualiza los contadores de las tarjetas del HTML
  document.getElementById('stat-total').textContent    = stats.total;
  document.getElementById('stat-active').textContent   = stats.active;
  document.getElementById('stat-inactive').textContent = stats.inactive;
  document.getElementById('stat-users').textContent    = stats.users;

  // Renderiza el desglose por categoría de producto
  const details = document.getElementById('stats-details');
  details.innerHTML = `
    <div class="stats-breakdown">
      <h3>📊 Desglose por Categoría</h3>
      <div class="breakdown-grid">
        ${Object.entries(stats.byType).map(([type, count]) => `
          <div class="breakdown-item">
            <span class="breakdown-type">
              ${typeConfig[type]?.emoji || '📦'} ${typeConfig[type]?.label || type}
            </span>
            <span class="breakdown-count">${count}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
};

/**
 * Renderiza la lista de usuarios
 * @param {Array} users - Array de usuarios
 */
const renderUsers = (users = []) => {
  if (users.length === 0) {
    userList.innerHTML = `
      <p style="padding:30px;text-align:center;color:var(--text-muted)">
        No hay usuarios registrados.
      </p>`;
    return;
  }
  userList.innerHTML = users.map(user => {
    const isSupplier = user instanceof Supplier;
    const roleLabel  = isSupplier ? '🚚 Proveedor' : '🛒 Cliente';
    const badgeClass = isSupplier ? 'book' : (user.membershipType === 'premium' ? 'premium' : 'standard');
    const extra = isSupplier
      ? `<p>Empresa: ${user.company}</p>
         <p>${user.isCertified ? '✅ Proveedor certificado' : 'Sin certificación'}</p>`
      : `<p>Membresía: <strong>${user.membershipType}</strong></p>
         <p>Compras realizadas: ${user.purchaseCount}</p>`;
    return `
      <div class="member-card">
        <div class="member-avatar">${user.name[0].toUpperCase()}</div>
        <div class="member-name">${user.name}</div>
        <div class="member-email">${user.email}</div>
        <span class="membership-badge ${badgeClass}">${roleLabel}</span>
        <div class="item-details" style="margin-top:12px;font-size:0.9rem;color:var(--text-secondary)">
          ${extra}
        </div>
      </div>
    `;
  }).join('');
};

/**
 * Renderiza el historial de transacciones
 * @param {Array} transactions - Array de transacciones
 */
const renderTransactions = (transactions = []) => {
  if (transactions.length === 0) {
    transactionList.innerHTML = `
      <p style="padding:30px;text-align:center;color:var(--text-muted)">
        Sin transacciones aún.
      </p>`;
    return;
  }
  const iconMap   = { INGRESO: '➕', RETIRO: '🗑️' };
  const statusMap = { INGRESO: 'active', RETIRO: 'returned' };
  transactionList.innerHTML = `
    <div class="loans-section" style="grid-column:1/-1">
      <h3>📋 Registro de Operaciones</h3>
      <div class="loans-list">
        ${[...transactions].reverse().map(t => `
          <div class="loan-card">
            <div class="loan-header">
              <span class="loan-item-title">${iconMap[t.type] || '🔄'} ${t.itemName}</span>
              <span class="loan-status ${statusMap[t.type] || 'active'}">${t.type}</span>
            </div>
            <div class="loan-info">
              <p>Categoría: ${typeConfig[t.itemType]?.emoji || ''} ${typeConfig[t.itemType]?.label || t.itemType}</p>
              <p>Fecha: ${new Date(t.date).toLocaleString('es-CO')}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
};

// ============================================
// CAMPOS DINÁMICOS DEL FORMULARIO SEGÚN TIPO
// ============================================

/**
 * Actualiza los campos dinámicos del formulario
 * según el tipo de producto seleccionado
 * @param {string} type - Tipo de producto
 */
const updateDynamicFields = (type) => {
  if (type === 'OrganicFood') {
    dynamicFields.innerHTML = `
      <div class="form-group">
        <label>Categoría *</label>
        <select id="food-category" required>
          <option value="">Selecciona una categoría</option>
          <option value="Fruta">Fruta</option>
          <option value="Verdura">Verdura</option>
          <option value="Cereal">Cereal</option>
          <option value="Lácteo vegetal">Lácteo vegetal</option>
          <option value="Legumbre">Legumbre</option>
          <option value="Semilla">Semilla</option>
        </select>
      </div>
      <div class="form-group">
        <label>Fecha de vencimiento *</label>
        <input type="date" id="food-expiry" required />
      </div>
      <div class="form-group">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
          <input type="checkbox" id="food-certified" checked />
          Tiene certificación orgánica oficial
        </label>
      </div>
    `;
  } else if (type === 'NaturalSupplement') {
    dynamicFields.innerHTML = `
      <div class="form-group">
        <label>Beneficio principal *</label>
        <input type="text" id="supp-benefit" placeholder="Ej: Energía, Inmunidad, Digestión..." required />
      </div>
      <div class="form-group">
        <label>Formato *</label>
        <select id="supp-format" required>
          <option value="">Selecciona un formato</option>
          <option value="Cápsula">Cápsula</option>
          <option value="Polvo">Polvo</option>
          <option value="Tintura">Tintura</option>
          <option value="Aceite">Aceite</option>
          <option value="Té">Té</option>
        </select>
      </div>
      <div class="form-group">
        <label>Dosis recomendada *</label>
        <input type="text" id="supp-dosage" placeholder="Ej: 2 cápsulas / día" required />
      </div>
    `;
  } else if (type === 'NaturalCare') {
    dynamicFields.innerHTML = `
      <div class="form-group">
        <label>Tipo de piel *</label>
        <select id="care-skin" required>
          <option value="">Selecciona tipo de piel</option>
          <option value="Seca">Seca</option>
          <option value="Grasa">Grasa</option>
          <option value="Mixta">Mixta</option>
          <option value="Sensible">Sensible</option>
          <option value="Todo tipo">Todo tipo</option>
        </select>
      </div>
      <div class="form-group">
        <label>Ingredientes principales *</label>
        <input type="text" id="care-ingredients" placeholder="Ej: Aloe vera, karité, lavanda..." required />
      </div>
      <div class="form-group">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
          <input type="checkbox" id="care-cruelty" checked />
          Cruelty-Free (libre de crueldad animal)
        </label>
      </div>
    `;
  } else {
    dynamicFields.innerHTML = '';
  }
};

// ============================================
// TODO 9: EVENT HANDLERS
// ============================================

/**
 * Maneja el envío del formulario de producto
 */
const handleFormSubmit = e => {
  // Implementa la creación de nuevos elementos
  e.preventDefault();

  // Obtén valores del formulario
  const name     = document.getElementById('item-name').value.trim();
  const location = document.getElementById('item-location').value.trim();
  const type     = itemTypeSelect.value;

  if (!name || !location || !type) return;

  let newItem = null;

  // Crea instancia de la clase correcta según el tipo seleccionado
  try {
    if (type === 'OrganicFood') {
      const category  = document.getElementById('food-category').value;
      const expiry    = document.getElementById('food-expiry').value;
      const certified = document.getElementById('food-certified').checked;
      newItem = new OrganicFood(name, location, category, expiry, certified);

    } else if (type === 'NaturalSupplement') {
      const benefit = document.getElementById('supp-benefit').value.trim();
      const format  = document.getElementById('supp-format').value;
      const dosage  = document.getElementById('supp-dosage').value.trim();
      newItem = new NaturalSupplement(name, location, benefit, format, dosage);

    } else if (type === 'NaturalCare') {
      const skinType    = document.getElementById('care-skin').value;
      const ingredients = document.getElementById('care-ingredients').value.trim();
      const crueltyFree = document.getElementById('care-cruelty').checked;
      newItem = new NaturalCare(name, location, skinType, ingredients, crueltyFree);
    }
  } catch (err) {
    alert('Error al crear el producto: ' + err.message);
    return;
  }

  // Agrega al sistema y re-renderiza
  if (newItem) {
    system.addItem(newItem);
    itemModal.style.display = 'none';
    itemForm.reset();
    dynamicFields.innerHTML = '';

    // Re-renderiza
    handleFilterChange();
    renderStats(system.getStats());
    renderTransactions(system.getAllTransactions());
  }
};

/**
 * Maneja cambios en los filtros
 */
const handleFilterChange = () => {
  // Implementa el filtrado
  let filtered = system.getAllItems();

  // Aplica filtros según los valores de los selectores
  const query  = searchInput.value.trim();
  const type   = filterType.value;
  const status = filterStatus.value;

  if (query)            filtered = filtered.filter(i => i.name.toLowerCase().includes(query.toLowerCase()));
  if (type !== 'all')   filtered = filtered.filter(i => i.getType() === type);
  if (status === 'active')   filtered = filtered.filter(i => i.isActive);
  if (status === 'inactive') filtered = filtered.filter(i => !i.isActive);

  renderItems(filtered);
};

/**
 * Maneja acciones en los productos (toggle, delete)
 */
const handleItemAction = e => {
  // Implementa usando event delegation
  const target = e.target;
  const itemId = target.dataset.id;
  if (!itemId) return;

  if (target.classList.contains('btn-toggle')) {
    const item = system.findItem(itemId);
    if (item.isActive) item.deactivate();
    else item.activate();
  }

  if (target.classList.contains('btn-delete')) {
    if (confirm('¿Eliminar este producto del inventario?')) {
      system.removeItem(itemId);
    }
  }

  handleFilterChange();
  renderStats(system.getStats());
  renderTransactions(system.getAllTransactions());
};

/**
 * Maneja el envío del formulario de usuario
 */
const handleUserSubmit = e => {
  e.preventDefault();
  const name  = document.getElementById('user-name').value.trim();
  const email = document.getElementById('user-email').value.trim();
  const role  = document.getElementById('user-role').value;
  if (!name || !email || !role) return;

  try {
    const user = role === 'Customer'
      ? new Customer(name, email, 'básico')
      : new Supplier(name, email, 'Proveedor independiente', false);

    system.addUser(user);
    userModal.style.display = 'none';
    userForm.reset();
    renderUsers(system.getAllUsers());
    renderStats(system.getStats());
  } catch (err) {
    alert('Error al registrar usuario: ' + err.message);
  }
};

// ============================================
// TODO 10: EVENT LISTENERS
// ============================================

// Adjunta los event listeners principales
itemForm.addEventListener('submit', handleFormSubmit);
filterType.addEventListener('change', handleFilterChange);
filterStatus.addEventListener('change', handleFilterChange);
searchInput.addEventListener('input', handleFilterChange);
itemList.addEventListener('click', handleItemAction);

// Listener para actualizar campos dinámicos al cambiar tipo
itemTypeSelect.addEventListener('change', e => updateDynamicFields(e.target.value));

// Listeners para modal de producto
addItemBtn.addEventListener('click', () => {
  document.getElementById('modal-title').textContent = 'Agregar Producto';
  itemForm.reset();
  dynamicFields.innerHTML = '';
  itemModal.style.display = 'flex';
});
document.getElementById('close-modal').addEventListener('click', () => itemModal.style.display = 'none');
document.getElementById('cancel-btn').addEventListener('click',  () => itemModal.style.display = 'none');
itemModal.addEventListener('click', e => { if (e.target === itemModal) itemModal.style.display = 'none'; });

// Listeners para modal de usuario
addUserBtn.addEventListener('click', () => {
  userForm.reset();
  userModal.style.display = 'flex';
});
document.getElementById('close-user-modal').addEventListener('click', () => userModal.style.display = 'none');
document.getElementById('cancel-user-btn').addEventListener('click',  () => userModal.style.display = 'none');
userModal.addEventListener('click', e => { if (e.target === userModal) userModal.style.display = 'none'; });

// Listeners para pestañas de navegación
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');

    // Actualiza el contenido de la pestaña al cambiar
    const tab = btn.dataset.tab;
    if (tab === 'transactions') renderTransactions(system.getAllTransactions());
    if (tab === 'users')        renderUsers(system.getAllUsers());
    if (tab === 'stats')        renderStats(system.getStats());
  });
});

// ============================================
// TODO 11: INICIALIZACIÓN
// ============================================

/**
 * Inicializa la aplicación
 */
const init = () => {
  // Implementa la inicialización
  renderItems(system.getAllItems());
  renderStats(system.getStats());
  console.log('✅ Sistema inicializado correctamente');
};

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);

// ============================================
// CHECKLIST DE VERIFICACIÓN
// ============================================
// CLASES Y HERENCIA:
// ✓ Clase base NaturalProduct con campos privados
// ✓ 3 clases derivadas: OrganicFood, NaturalSupplement, NaturalCare
// ✓ Uso correcto de super() en constructores
// ✓ Método getInfo() implementado en cada clase derivada
//
// ENCAPSULACIÓN:
// ✓ Todos los campos son privados (#)
// ✓ Getters para acceso a propiedades
// ✓ Setters con validación donde corresponda
//
// CARACTERÍSTICAS MODERNAS:
// ✓ Static block en MainSystem (OrganicStore)
// ✓ Métodos estáticos: isValidId(), generateId()
// ✓ Uso de crypto.randomUUID() para IDs
//
// CÓDIGO:
// ✓ Comentarios en español
// ✓ Nomenclatura técnica en inglés
// ✓ Nombres de clases adaptados al dominio de tienda orgánica