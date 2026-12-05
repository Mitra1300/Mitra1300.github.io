/**
 * Account e rubrica simulati (05/12/2026). Tutto resta nel browser (localStorage): nessun dato parte verso un server.
 * La password non si salva mai in chiaro: si conserva solo l'impronta SHA-256 di sale + password (SubtleCrypto).
 * Chiavi: vera-account-v1 (account per email), vera-sessione-v1 (chi è dentro), vera-rubrica-v1:<email> (persone).
 */

export interface Account {
  email: string;
  nome: string;
  sale: string;
  impronta: string;
  codice: string;
  colore: 'azzurro' | 'fucsia' | 'giallo' | 'lime';
  creato: string;
}

export interface Persona {
  id: string;
  codice: string;
  nome: string;
  /** foto ritagliata a cerchio, JPEG in data URL; vuota = iniziali sul colore */
  foto: string;
  colore: 'azzurro' | 'fucsia' | 'giallo' | 'lime';
  preferita: boolean;
  aggiunta: string;
}

const CHIAVE_ACCOUNT = 'vera-account-v1';
const CHIAVE_SESSIONE = 'vera-sessione-v1';
const chiaveRubrica = (email: string) => `vera-rubrica-v1:${email}`;

function leggi<T>(chiave: string, vuoto: T): T {
  try { return JSON.parse(localStorage.getItem(chiave) ?? 'null') ?? vuoto; } catch { return vuoto; }
}
function scrivi(chiave: string, valore: unknown): boolean {
  try { localStorage.setItem(chiave, JSON.stringify(valore)); return true; } catch { return false; }
}

// ---------- codice amico ----------
/** Lettere e cifre che non si confondono tra loro (niente 0/O, 1/I, 5/S, 8/B) */
const ALFABETO = 'ACDEFGHJKLMNPQRTUVWXY34679';

export function nuovoCodice(): string {
  const n = crypto.getRandomValues(new Uint8Array(8));
  const c = [...n].map((x) => ALFABETO[x % ALFABETO.length]).join('');
  return `VERA-${c.slice(0, 4)}-${c.slice(4)}`;
}

/** Normalizza quello che scrive la persona («abcd efgh», «vera abcdefgh») nel formato VERA-ABCD-EFGH; null se non è valido */
export function normalizzaCodice(testo: string): string | null {
  let t = testo.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (t.startsWith('VERA')) t = t.slice(4);
  if (t.length !== 8) return null;
  if ([...t].some((x) => !ALFABETO.includes(x))) return null;
  return `VERA-${t.slice(0, 4)}-${t.slice(4)}`;
}

// ---------- password ----------
async function impronta(sale: string, password: string): Promise<string> {
  const dati = new TextEncoder().encode(`${sale}:${password}`);
  const h = await crypto.subtle.digest('SHA-256', dati);
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// ---------- account ----------
const tuttiGliAccount = () => leggi<Record<string, Account>>(CHIAVE_ACCOUNT, {});
const normalizzaEmail = (e: string) => e.trim().toLowerCase();

export async function creaAccount(nome: string, email: string, password: string): Promise<Account | 'esiste' | 'memoria'> {
  const tutti = tuttiGliAccount();
  const e = normalizzaEmail(email);
  if (tutti[e]) return 'esiste';
  const sale = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const account: Account = {
    email: e, nome: nome.trim(), sale, impronta: await impronta(sale, password),
    codice: nuovoCodice(), colore: 'fucsia', creato: new Date().toISOString(),
  };
  tutti[e] = account;
  if (!scrivi(CHIAVE_ACCOUNT, tutti)) return 'memoria';
  scrivi(CHIAVE_SESSIONE, { email: e });
  return account;
}

export async function accedi(email: string, password: string): Promise<Account | null> {
  const a = tuttiGliAccount()[normalizzaEmail(email)];
  if (!a || (await impronta(a.sale, password)) !== a.impronta) return null;
  scrivi(CHIAVE_SESSIONE, { email: a.email });
  return a;
}

export function accountAttivo(): Account | null {
  const s = leggi<{ email?: string } | null>(CHIAVE_SESSIONE, null);
  return s?.email ? tuttiGliAccount()[s.email] ?? null : null;
}

export function aggiornaAccount(modifiche: Partial<Pick<Account, 'nome' | 'colore'>>): Account | null {
  const a = accountAttivo();
  if (!a) return null;
  const tutti = tuttiGliAccount();
  tutti[a.email] = { ...a, ...modifiche };
  scrivi(CHIAVE_ACCOUNT, tutti);
  return tutti[a.email];
}

export function esci() {
  try { localStorage.removeItem(CHIAVE_SESSIONE); } catch { /* niente da togliere */ }
}

/** Cancella account e rubrica della persona dentro, poi esce */
export function cancellaAccount() {
  const a = accountAttivo();
  if (!a) return;
  const tutti = tuttiGliAccount();
  delete tutti[a.email];
  scrivi(CHIAVE_ACCOUNT, tutti);
  try { localStorage.removeItem(chiaveRubrica(a.email)); } catch { /* niente */ }
  esci();
}

// ---------- rubrica ----------
export function rubrica(): Persona[] {
  const a = accountAttivo();
  return a ? leggi<Persona[]>(chiaveRubrica(a.email), []) : [];
}

export function salvaRubrica(persone: Persona[]): boolean {
  const a = accountAttivo();
  return a ? scrivi(chiaveRubrica(a.email), persone) : false;
}

export function iniziali(nome: string): string {
  const parti = nome.trim().split(/\s+/).filter(Boolean);
  return ((parti[0]?.[0] ?? '') + (parti.length > 1 ? parti[parti.length - 1][0] : '')).toUpperCase() || '?';
}

export function nuovoId(): string {
  return [...crypto.getRandomValues(new Uint8Array(6))].map((b) => b.toString(16).padStart(2, '0')).join('');
}
