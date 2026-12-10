import {
  DEMO_DB_STORAGE_KEY,
  DEMO_SCHOOL_ID,
  DEMO_USER_ID,
} from './demoTrial';

type DemoRow = Record<string, unknown>;
type DemoDatabase = Record<string, DemoRow[]>;

function genId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function buildInitialDemoDb(): DemoDatabase {
  const now = Date.now();
  const iso = (offsetHours = 0) => new Date(now + offsetHours * 3600000).toISOString();

  return {
    schools: [
      {
        id: DEMO_SCHOOL_ID,
        name: 'Escola Infantil Modelo (Demo)',
        slug: 'escola-infantil-demo',
        logo_url: null,
        primary_color: '#0D9488',
        address: 'Rua das Flores, 123 - Jardim Primavera - São Paulo, SP',
        phone: '(11) 1234-5678',
        email: 'contato@escolainfantil.com.br',
        cnpj: '12.345.678/0001-90',
        created_at: iso(-720),
      },
    ],
    profiles: [
      {
        id: DEMO_USER_ID,
        school_id: DEMO_SCHOOL_ID,
        full_name: 'Usuário Teste (Demo 24h)',
        email: 'demo@escola.maximosistemas.com',
        phone: '(11) 99999-0000',
        cpf: null,
        avatar_url: null,
        role: 'admin',
        status: 'approved',
        created_at: iso(-240),
        updated_at: iso(-1),
      },
      {
        id: 'demo-teacher-01',
        school_id: DEMO_SCHOOL_ID,
        full_name: 'Profa. Juliana Mendes Silva',
        email: 'juliana.mendes@escola.com.br',
        phone: '(11) 98888-1111',
        cpf: null,
        avatar_url: null,
        role: 'teacher',
        status: 'approved',
        assigned_class_name: 'Maternal I',
        created_at: iso(-200),
        updated_at: iso(-12),
      },
      {
        id: 'demo-teacher-02',
        school_id: DEMO_SCHOOL_ID,
        full_name: 'Profa. Ana Beatriz Ramos',
        email: 'ana.beatriz@escola.com.br',
        phone: '(11) 98888-2222',
        cpf: null,
        avatar_url: null,
        role: 'teacher',
        status: 'approved',
        assigned_class_name: 'Berçário I',
        created_at: iso(-180),
        updated_at: iso(-12),
      },
      {
        id: 'demo-teacher-03',
        school_id: DEMO_SCHOOL_ID,
        full_name: 'Prof. Rafael Costa Nunes',
        email: 'rafael.costa@escola.com.br',
        phone: '(11) 98888-3333',
        cpf: null,
        avatar_url: null,
        role: 'teacher',
        status: 'approved',
        assigned_class_name: 'Jardim II',
        created_at: iso(-160),
        updated_at: iso(-10),
      },
      {
        id: 'demo-parent-01',
        school_id: DEMO_SCHOOL_ID,
        full_name: 'Mariana Costa (Mãe do Pedro)',
        email: 'mariana.costa@gmail.com',
        phone: '(11) 97777-2222',
        cpf: '123.456.789-00',
        avatar_url: null,
        role: 'parent',
        status: 'approved',
        created_at: iso(-120),
        updated_at: iso(-6),
      },
      {
        id: 'demo-parent-02',
        school_id: DEMO_SCHOOL_ID,
        full_name: 'Fernando Almeida (Pai da Laura)',
        email: 'fernando.almeida@gmail.com',
        phone: '(11) 96666-3333',
        cpf: '234.567.890-11',
        avatar_url: null,
        role: 'parent',
        status: 'pending',
        created_at: iso(-4),
        updated_at: iso(-4),
      },
    ],
    classes: [
      {
        id: 'demo-class-01',
        school_id: DEMO_SCHOOL_ID,
        name: 'Berçário I',
        grade_level: 'Berçário',
        academic_year: 2026,
        teacher_id: DEMO_USER_ID,
        max_capacity: 12,
        schedule: { shift: 'Integral' },
        created_at: iso(-300),
      },
      {
        id: 'demo-class-02',
        school_id: DEMO_SCHOOL_ID,
        name: 'Maternal I',
        grade_level: 'Maternal',
        academic_year: 2026,
        teacher_id: DEMO_USER_ID,
        max_capacity: 16,
        schedule: { shift: 'Manhã' },
        created_at: iso(-290),
      },
      {
        id: 'demo-class-03',
        school_id: DEMO_SCHOOL_ID,
        name: 'Jardim II',
        grade_level: 'Pré-escola',
        academic_year: 2026,
        teacher_id: 'demo-teacher-03',
        max_capacity: 20,
        schedule: { shift: 'Tarde' },
        created_at: iso(-280),
      },
    ],
    students: [
      {
        id: 'demo-student-01',
        school_id: DEMO_SCHOOL_ID,
        full_name: 'Pedro Henrique Costa',
        date_of_birth: '2022-04-12',
        gender: 'Masculino',
        photo_url: null,
        parent_guardian_id: DEMO_USER_ID,
        emergency_contact_name: 'Mariana Costa',
        emergency_contact_phone: '(11) 97777-2222',
        medical_notes: 'Sem restrições alimentares.',
        created_at: iso(-220),
      },
      {
        id: 'demo-student-02',
        school_id: DEMO_SCHOOL_ID,
        full_name: 'Helena Vitória Martins',
        date_of_birth: '2021-09-18',
        gender: 'Feminino',
        photo_url: null,
        parent_guardian_id: DEMO_USER_ID,
        emergency_contact_name: 'Carla Martins',
        emergency_contact_phone: '(11) 98123-4567',
        medical_notes: 'Intolerância leve à lactose.',
        created_at: iso(-210),
      },
      {
        id: 'demo-student-03',
        school_id: DEMO_SCHOOL_ID,
        full_name: 'Gabriel Oliveira Souza',
        date_of_birth: '2023-02-03',
        gender: 'Masculino',
        photo_url: null,
        parent_guardian_id: 'demo-parent-01',
        emergency_contact_name: 'Patrícia Souza',
        emergency_contact_phone: '(11) 98234-5678',
        medical_notes: null,
        created_at: iso(-190),
      },
      {
        id: 'demo-student-04',
        school_id: DEMO_SCHOOL_ID,
        full_name: 'Laura Beatriz Almeida',
        date_of_birth: '2020-11-27',
        gender: 'Feminino',
        photo_url: null,
        parent_guardian_id: 'demo-parent-02',
        emergency_contact_name: 'Fernando Almeida',
        emergency_contact_phone: '(11) 96666-3333',
        medical_notes: null,
        created_at: iso(-150),
      },
      {
        id: 'demo-student-05',
        school_id: DEMO_SCHOOL_ID,
        full_name: 'Miguel Teixeira Lima',
        date_of_birth: '2021-06-15',
        gender: 'Masculino',
        photo_url: null,
        parent_guardian_id: 'demo-parent-01',
        emergency_contact_name: 'Tatiana Lima',
        emergency_contact_phone: '(11) 97111-2233',
        medical_notes: 'Rinite alérgica leve.',
        created_at: iso(-120),
      },
    ],
    enrollments: [
      {
        id: 'demo-enr-01',
        school_id: DEMO_SCHOOL_ID,
        type: 'matricula',
        student_name: 'Lucas Gabriel Ferreira',
        student_dob: '2022-05-14',
        parent_name: 'Camila Ferreira Ramos',
        parent_email: 'camila.ferreira@gmail.com',
        parent_phone: '(11) 98765-4321',
        parent_cpf: '234.567.890-12',
        address: { street: 'Rua das Camélias, 240 - São Paulo, SP' },
        previous_school: 'Creche Pequeno Príncipe',
        medical_info: 'Sem alergias conhecidas.',
        documents: {},
        status: 'pending',
        reviewed_by: null,
        reviewed_at: null,
        rejection_reason: null,
        created_at: iso(-3),
      },
      {
        id: 'demo-enr-02',
        school_id: DEMO_SCHOOL_ID,
        type: 'rematricula',
        student_name: 'Arthur Miguel dos Santos',
        student_dob: '2021-03-08',
        parent_name: 'Beatriz Santos Oliveira',
        parent_email: 'beatriz.santos@gmail.com',
        parent_phone: '(11) 96543-2109',
        parent_cpf: '456.789.012-34',
        address: { street: 'Rua Vergueiro, 950 - São Paulo, SP' },
        previous_school: 'Matriculado no Maternal I',
        medical_info: null,
        documents: {},
        status: 'pending',
        reviewed_by: null,
        reviewed_at: null,
        rejection_reason: null,
        created_at: iso(-6),
      },
      {
        id: 'demo-enr-03',
        school_id: DEMO_SCHOOL_ID,
        type: 'matricula',
        student_name: 'Sophia Helena Rodrigues',
        student_dob: '2020-11-20',
        parent_name: 'Rodrigo Rodrigues Alves',
        parent_email: 'rodrigo.alves@hotmail.com',
        parent_phone: '(11) 97654-3210',
        parent_cpf: '345.678.901-23',
        address: { street: 'Av. Brigadeiro Luis Antonio, 1800 - São Paulo, SP' },
        previous_school: 'Escola Maternal Sonho Meu',
        medical_info: 'Alergia a frutos do mar.',
        documents: {},
        status: 'approved',
        reviewed_by: DEMO_USER_ID,
        reviewed_at: iso(-24),
        rejection_reason: null,
        created_at: iso(-48),
      },
    ],
    subjects: [
      {
        id: 'demo-subj-01',
        school_id: DEMO_SCHOOL_ID,
        name: 'Desenvolvimento Geral',
        code: 'DG-01',
        description: 'Coordenação motora, linguagem e socialização',
      },
      {
        id: 'demo-subj-02',
        school_id: DEMO_SCHOOL_ID,
        name: 'Artes e Ludicidade',
        code: 'AL-02',
        description: 'Expressão criativa, pintura e música',
      },
    ],
    grades: [
      {
        id: 'demo-grade-01',
        school_id: DEMO_SCHOOL_ID,
        student_id: 'demo-student-01',
        class_id: 'demo-class-02',
        subject_id: 'demo-subj-01',
        teacher_id: DEMO_USER_ID,
        grade_type: 'avaliacao',
        score: 9.5,
        max_score: 10,
        description: 'Excelente interação em atividades em grupo e expressão oral.',
        graded_at: iso(-72),
        created_at: iso(-72),
      },
      {
        id: 'demo-grade-02',
        school_id: DEMO_SCHOOL_ID,
        student_id: 'demo-student-02',
        class_id: 'demo-class-02',
        subject_id: 'demo-subj-02',
        teacher_id: DEMO_USER_ID,
        grade_type: 'participacao',
        score: 9.8,
        max_score: 10,
        description: 'Ótima coordenação motora nas oficinas de pintura e colagem.',
        graded_at: iso(-48),
        created_at: iso(-48),
      },
    ],
    report_cards: [
      {
        id: 'demo-rc-01',
        school_id: DEMO_SCHOOL_ID,
        student_id: 'demo-student-01',
        class_id: 'demo-class-02',
        period: '1º Bimestre 2026',
        generated_at: iso(-48),
        pdf_url: null,
        notes: 'O Pedro demonstrou grande entusiasmo nas rodas de leitura e ótima adaptação com os colegas.',
        approved_by: DEMO_USER_ID,
      },
      {
        id: 'demo-rc-02',
        school_id: DEMO_SCHOOL_ID,
        student_id: 'demo-student-02',
        class_id: 'demo-class-02',
        period: '1º Bimestre 2026',
        generated_at: iso(-36),
        pdf_url: null,
        notes: 'Helena participa com alegria das atividades musicais e desenvolve autonomia crescente.',
        approved_by: DEMO_USER_ID,
      },
    ],
    student_projects: [
      {
        id: 'demo-proj-01',
        school_id: DEMO_SCHOOL_ID,
        title: 'Horta Escolar — Plantio de Temperos',
        description: 'As turmas do Maternal cuidaram dos canteiros e acompanharam a germinação das sementes.',
        class_id: 'demo-class-02',
        student_id: 'demo-student-01',
        teacher_id: DEMO_USER_ID,
        category: 'projeto',
        media_urls: [
          'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=80',
        ],
        is_published: true,
        created_at: iso(-40),
      },
      {
        id: 'demo-proj-02',
        school_id: DEMO_SCHOOL_ID,
        title: 'Oficina de Pintura com Guache',
        description: 'Exploração de cores primárias e criatividade livre em papel kraft.',
        class_id: 'demo-class-02',
        student_id: 'demo-student-02',
        teacher_id: DEMO_USER_ID,
        category: 'atividades',
        media_urls: [
          'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
        ],
        is_published: true,
        created_at: iso(-20),
      },
    ],
    messages: [
      {
        id: 'demo-msg-01',
        school_id: DEMO_SCHOOL_ID,
        sender_id: DEMO_USER_ID,
        recipient_id: DEMO_USER_ID,
        subject: 'Reunião Pedagógica de Boas-Vindas',
        body: 'Lembramos que na próxima sexta-feira teremos nossa conversa sobre o projeto literário do semestre.',
        read_at: null,
        created_at: iso(-18),
      },
    ],
    site_content: [],
  };
}

export function ensureDemoDbSeeded(): DemoDatabase {
  try {
    const raw = localStorage.getItem(DEMO_DB_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DemoDatabase;
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    }
  } catch {
    // Recria seed se corrompido
  }
  const initial = buildInitialDemoDb();
  writeDemoDb(initial);
  return initial;
}

function writeDemoDb(db: DemoDatabase): void {
  try {
    localStorage.setItem(DEMO_DB_STORAGE_KEY, JSON.stringify(db));
  } catch (err) {
    console.warn('Erro ao persistir banco demo local:', err);
  }
}

type FilterFn = (row: DemoRow) => boolean;

function parseOrCondition(expr: string): FilterFn {
  const clauses = expr.split(',').map((s) => s.trim()).filter(Boolean);
  return (row) =>
    clauses.some((clause) => {
      const parts = clause.split('.');
      if (parts.length < 3) return false;
      const col = parts[0];
      const op = parts[1];
      const val = parts.slice(2).join('.');
      if (op === 'eq') return String(row[col] ?? '') === val;
      if (op === 'neq') return String(row[col] ?? '') !== val;
      if (op === 'ilike') {
        const needle = val.replace(/%/g, '').toLowerCase();
        return String(row[col] ?? '').toLowerCase().includes(needle);
      }
      return false;
    });
}

class DemoQueryBuilder {
  private table: string;
  private op: 'select' | 'insert' | 'update' | 'upsert' | 'delete' = 'select';
  private payload: DemoRow | DemoRow[] | null = null;
  private filters: FilterFn[] = [];
  private orderBy: { col: string; ascending: boolean } | null = null;
  private maxRows: number | null = null;
  private singleMode: 'none' | 'single' | 'maybeSingle' = 'none';
  private selectOpts: { count?: string; head?: boolean } = {};

  constructor(table: string) {
    this.table = table;
  }

  select(_columns = '*', opts: { count?: string; head?: boolean } = {}) {
    if (this.op === 'select') {
      this.selectOpts = opts || {};
    }
    return this;
  }

  insert(values: DemoRow | DemoRow[]) {
    this.op = 'insert';
    this.payload = values;
    return this;
  }

  update(values: DemoRow) {
    this.op = 'update';
    this.payload = values;
    return this;
  }

  upsert(values: DemoRow | DemoRow[]) {
    this.op = 'upsert';
    this.payload = values;
    return this;
  }

  delete() {
    this.op = 'delete';
    return this;
  }

  eq(col: string, val: unknown) {
    this.filters.push((row) => row[col] === val);
    return this;
  }

  neq(col: string, val: unknown) {
    this.filters.push((row) => row[col] !== val);
    return this;
  }

  in(col: string, vals: unknown[]) {
    this.filters.push((row) => vals.includes(row[col]));
    return this;
  }

  ilike(col: string, pattern: string) {
    const needle = String(pattern).replace(/%/g, '').toLowerCase();
    this.filters.push((row) => String(row[col] ?? '').toLowerCase().includes(needle));
    return this;
  }

  or(expr: string) {
    this.filters.push(parseOrCondition(expr));
    return this;
  }

  order(col: string, opts?: { ascending?: boolean }) {
    this.orderBy = { col, ascending: opts?.ascending !== false };
    return this;
  }

  limit(n: number) {
    this.maxRows = n;
    return this;
  }

  single() {
    this.singleMode = 'single';
    return this;
  }

  maybeSingle() {
    this.singleMode = 'maybeSingle';
    return this;
  }

  private execute(): { data: unknown; error: null | { message: string }; count: number | null } {
    const db = ensureDemoDbSeeded();
    const rows = Array.isArray(db[this.table]) ? [...db[this.table]] : [];
    const matchesAll = (r: DemoRow) => this.filters.every((fn) => fn(r));
    const nowIso = new Date().toISOString();

    if (this.op === 'insert') {
      const items = (Array.isArray(this.payload) ? this.payload : [this.payload || {}]).map((item) => ({
        id: item.id || genId(this.table),
        created_at: item.created_at || nowIso,
        ...item,
      }));
      db[this.table] = [...items, ...rows];
      writeDemoDb(db);
      if (this.singleMode === 'single' || this.singleMode === 'maybeSingle') {
        return { data: items[0] ?? null, error: null, count: items.length };
      }
      return { data: items, error: null, count: items.length };
    }

    if (this.op === 'update') {
      const patch = (this.payload as DemoRow) || {};
      const updatedRows: DemoRow[] = [];
      db[this.table] = rows.map((row) => {
        if (!matchesAll(row)) return row;
        const next = { ...row, ...patch, updated_at: nowIso };
        updatedRows.push(next);
        return next;
      });
      writeDemoDb(db);
      if (this.singleMode === 'single' || this.singleMode === 'maybeSingle') {
        return { data: updatedRows[0] ?? null, error: null, count: updatedRows.length };
      }
      return { data: updatedRows, error: null, count: updatedRows.length };
    }

    if (this.op === 'upsert') {
      const items = Array.isArray(this.payload) ? this.payload : [this.payload || {}];
      const nextRows = [...rows];
      const saved: DemoRow[] = [];
      for (const item of items) {
        const keyCol = item.id ? 'id' : item.school_id && this.table === 'site_content' ? 'school_id' : 'id';
        const keyVal = item[keyCol];
        const idx = keyVal ? nextRows.findIndex((r) => r[keyCol] === keyVal) : -1;
        if (idx >= 0) {
          nextRows[idx] = { ...nextRows[idx], ...item, updated_at: nowIso };
          saved.push(nextRows[idx]);
        } else {
          const created = { id: item.id || genId(this.table), created_at: nowIso, ...item };
          nextRows.unshift(created);
          saved.push(created);
        }
      }
      db[this.table] = nextRows;
      writeDemoDb(db);
      return {
        data: this.singleMode !== 'none' ? saved[0] ?? null : saved,
        error: null,
        count: saved.length,
      };
    }

    if (this.op === 'delete') {
      const kept: DemoRow[] = [];
      const removed: DemoRow[] = [];
      for (const row of rows) {
        if (matchesAll(row)) removed.push(row);
        else kept.push(row);
      }
      db[this.table] = kept;
      writeDemoDb(db);
      return { data: removed, error: null, count: removed.length };
    }

    // SELECT
    let result = rows.filter(matchesAll);
    if (this.orderBy) {
      const { col, ascending } = this.orderBy;
      result.sort((a, b) => {
        const av = a[col] ?? '';
        const bv = b[col] ?? '';
        if (av < bv) return ascending ? -1 : 1;
        if (av > bv) return ascending ? 1 : -1;
        return 0;
      });
    }
    const totalCount = result.length;
    if (this.maxRows !== null) {
      result = result.slice(0, this.maxRows);
    }

    if (this.selectOpts.head) {
      return { data: null, error: null, count: totalCount };
    }

    if (this.singleMode === 'single') {
      if (result.length === 0) {
        return { data: null, error: { message: 'Registro não encontrado (demo)' }, count: 0 };
      }
      return { data: result[0], error: null, count: 1 };
    }

    if (this.singleMode === 'maybeSingle') {
      return { data: result[0] ?? null, error: null, count: result.length > 0 ? 1 : 0 };
    }

    return {
      data: result,
      error: null,
      count: this.selectOpts.count === 'exact' ? totalCount : null,
    };
  }

  then<TResult1 = unknown, TResult2 = never>(
    onfulfilled?: ((value: { data: unknown; error: null | { message: string }; count: number | null }) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
  ): Promise<TResult1 | TResult2> {
    try {
      const res = this.execute();
      return Promise.resolve(res).then(onfulfilled ?? undefined, onrejected ?? undefined);
    } catch (err) {
      return Promise.reject(err).then(onfulfilled ?? undefined, onrejected ?? undefined);
    }
  }
}

export function createDemoQueryBuilder(table: string) {
  return new DemoQueryBuilder(table);
}

export const demoStorageMock = {
  from() {
    return {
      upload: async () => ({ data: { path: 'demo/mock-file' }, error: null }),
      getPublicUrl: (path: string) => ({ data: { publicUrl: path } }),
      remove: async () => ({ data: [], error: null }),
      list: async () => ({ data: [], error: null }),
    };
  },
};
