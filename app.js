/* =========================================================
   1. الثوابت والترجمة والأمثلة
   ========================================================= */
const $ = (id) => document.getElementById(id);
const MAX_LOOP_ITERATIONS = 500;
const LINE_HEIGHT_PX = 22.5;
const EDITOR_PADDING_TOP = 14;
const ALLOWED_TYPES = new Set(["NUMBER", "STRING", "BOOLEAN"]);

const sampleCode = `VARIABLES
  A : NUMBER
  B : NUMBER
  R : NUMBER
BEGIN
  // Euclidean algorithm for GCD
  PRINT "Enter two positive integers"
  READ A
  READ B
  WHILE (B != 0) DO
    R = A % B
    A = B
    B = R
  END_WHILE
  PRINT "GCD:"
  PRINT A
END`;

const newProjectTemplate = `VARIABLES
  x : NUMBER
BEGIN
  x = 0
  PRINT x
END`;

const i18n = {
  ar: {
    appSubtitle: "بيئة تعليمية للخوارزميات والمخططات · V0.3",
    newBtnText: "مشروع جديد",
    openBtnText: "فتح",
    saveBtnText: "حفظ",
    downloadBtnText: "تصدير .algo",
    langBtnText: "Français",
    projLabel: "المشروع الحالي",
    defaultProj: "خوارزمية جديدة",
    statusReady: "جاهز",
    statusUnsaved: "تعديلات غير محفوظة",
    statusSaved: "تم الحفظ محلياً",
    statusSaveFailed: "تعذر الحفظ المحلي",
    statusSample: "تم تحميل مثال PGCD",
    statusFormat: "تم تنسيق المسافات البادئة",
    statusDone: "اكتمل التنفيذ",
    statusLayoutReset: "تم تطبيق الترتيب الشجري",
    statusSvgExported: "تم تصدير المخطط بصيغة SVG",
    statusWaitingInput: "بانتظار إدخال قيمة...",
    tabTextLabel: "محرر النصوص",
    tabFlowLabel: "المخطط الانسيابي",
    editorTitle: "محرر الخوارزمية",
    editorSub: "صياغة إنجليزية قياسية مع التحقق من الأنواع",
    sampleBtnText: "مثال PGCD",
    formatBtnText: "تنسيق الكود",
    editorHint: "يدعم: VARIABLES (NUMBER / STRING / BOOLEAN)، BEGIN/END، READ، PRINT، IF / ELSE IF / ELSE / END_IF، WHILE / END_WHILE، FOR / END_FOR.",
    flowTitle: "المخطط الانسيابي التفاعلي",
    flowSub: "اسحب العقد لتحريكها، أو انقر على عقدة للانتقال إلى سطرها في الكود",
    exportSvgText: "تصدير SVG",
    autoLayoutText: "ترتيب شجري",
    refreshFlowText: "تحديث",
    flowHint: "الأشكال القياسية: كبسولة (بداية/نهاية) · معيّن (شرط/حلقة) · متوازي أضلاع (READ/PRINT) · مستطيل (معالجة).",
    execTitle: "التنفيذ والمخرجات",
    execSub: "تشغيل كامل أو خطوة بخطوة مع إدخال مدمج",
    runBtnText: "تنفيذ",
    stepBtnText: "خطوة",
    resetBtnText: "إعادة",
    outLabel: "مخرجات البرنامج",
    outReset: "تمت إعادة التهيئة.",
    outEmpty: "لا توجد مخرجات بعد.",
    varsLabel: "المتغيرات والأنواع",
    varsEmpty: "لا توجد قيم بعد",
    helpTitle: "مرجع الكلمات المفتاحية",
    helpNote: "ملاحظة: يدعم المفسّر العوامل المنطقية AND و OR و NOT ويتحقق تلقائياً من أنواع المتغيرات والقسمة على صفر.",
    footerText: "AlgoStudio V0.3 · يعمل محلياً عبر المتصفح دون إرسال بياناتك إلى خوادم خارجية.",
    langChanged: "تم تغيير اللغة إلى العربية",
    confirmNew: "إنشاء مشروع جديد؟ سيتم استبدال المحتوى الحالي.",
    errMissingBeginEnd: "يجب تضمين BEGIN و END في الخوارزمية",
    errNoExecutable: "لا توجد تعليمات قابلة للتنفيذ",
    errMissingEndIf: (line) => `السطر ${line}: END_IF مفقودة`,
    errMissingEndWhile: (line) => `السطر ${line}: END_WHILE مفقودة`,
    errMissingEndFor: (line) => `السطر ${line}: END_FOR مفقودة`,
    errUnexpectedBlock: (line, raw) => `السطر ${line}: كلمة كتلة غير متوقعة: ${raw}`,
    errSyntax: (line, raw) => `السطر ${line}: تعليمة غير مدعومة أو صياغة غير صحيحة: ${raw}`,
    errUnknownType: (line, type) => `السطر ${line}: نوع غير مدعوم (${type}). الأنواع المسموحة: NUMBER, STRING, BOOLEAN`,
    errDuplicateVar: (line, name) => `السطر ${line}: المتغير ${name} مصرح به مسبقاً`,
    errBadExpr: (expr) => `تعبير غير مسموح أو غير صالح: ${expr}`,
    errDivZero: "خطأ رياضي: القسمة على صفر غير مسموحة",
    errMathDomain: "خطأ رياضي: قيمة خارج النطاق المسموح (NaN أو Infinity)",
    errUndeclared: (name) => `المتغير غير مصرح به: ${name}`,
    errUninitialized: (name) => `المتغير ${name} استُخدم قبل إسناد قيمة له`,
    errTypeMismatch: (name, expected, actual) => `عدم توافق النوع للمتغير ${name}: المتوقع ${expected} لكن القيمة من نوع ${actual}`,
    errReadCancel: "تم إلغاء إدخال القيمة",
    promptRead: (name, type) => `أدخل قيمة للمتغير ${name} (${type}):`,
    errLoopLimit: (kind) => `تجاوزت حلقة ${kind} الحد المسموح (${MAX_LOOP_ITERATIONS} دورة)`,
    errForBounds: "حدود حلقة FOR يجب أن تكون أرقاماً صحيحة",
    errRuntime: (line, msg) => `خطأ أثناء التنفيذ (السطر ${line}): ${msg}`,
    errOpenFile: (msg) => `تعذر فتح الملف: ${msg}`
  },
  fr: {
    appSubtitle: "Environnement éducatif d'algorithmique et organigrammes · V0.3",
    newBtnText: "Nouveau",
    openBtnText: "Ouvrir",
    saveBtnText: "Sauvegarder",
    downloadBtnText: "Exporter .algo",
    langBtnText: "العربية",
    projLabel: "Projet courant",
    defaultProj: "Nouvel algorithme",
    statusReady: "Prêt",
    statusUnsaved: "Modifications non enregistrées",
    statusSaved: "Enregistré localement",
    statusSaveFailed: "Échec de l'enregistrement local",
    statusSample: "Exemple PGCD chargé",
    statusFormat: "Indentation mise à jour",
    statusDone: "Exécution terminée",
    statusLayoutReset: "Disposition hiérarchique appliquée",
    statusSvgExported: "Organigramme exporté en SVG",
    statusWaitingInput: "En attente de saisie...",
    tabTextLabel: "Éditeur de texte",
    tabFlowLabel: "Organigramme",
    editorTitle: "Éditeur d'algorithme",
    editorSub: "Syntaxe anglaise standard avec vérification des types",
    sampleBtnText: "Exemple PGCD",
    formatBtnText: "Formater",
    editorHint: "Prend en charge : VARIABLES (NUMBER / STRING / BOOLEAN), BEGIN/END, READ, PRINT, IF / ELSE IF / ELSE / END_IF, WHILE / END_WHILE, FOR / END_FOR.",
    flowTitle: "Organigramme interactif",
    flowSub: "Glissez les nœuds ou cliquez sur un nœud pour cibler sa ligne dans le code",
    exportSvgText: "Exporter SVG",
    autoLayoutText: "Disposition arbre",
    refreshFlowText: "Actualiser",
    flowHint: "Formes normalisées : capsule (début/fin) · losange (condition/boucle) · parallélogramme (READ/PRINT) · rectangle (traitement).",
    execTitle: "Exécution et sorties",
    execSub: "Exécution complète ou pas à pas avec saisie intégrée",
    runBtnText: "Exécuter",
    stepBtnText: "Pas à pas",
    resetBtnText: "Réinitialiser",
    outLabel: "Sortie console",
    outReset: "Réinitialisé.",
    outEmpty: "Aucune sortie pour le moment.",
    varsLabel: "Variables et types",
    varsEmpty: "Aucune valeur",
    helpTitle: "Référence des mots-clés",
    helpNote: "Note : l'interpréteur prend en charge AND, OR, NOT et vérifie les types ainsi que la division par zéro.",
    footerText: "AlgoStudio V0.3 · Fonctionne localement dans le navigateur sans envoyer vos données.",
    langChanged: "Langue changée en français",
    confirmNew: "Créer un nouveau projet ? Le contenu actuel sera remplacé.",
    errMissingBeginEnd: "BEGIN et END sont requis dans l'algorithme",
    errNoExecutable: "Aucune instruction exécutable trouvée",
    errMissingEndIf: (line) => `Ligne ${line} : END_IF manquante`,
    errMissingEndWhile: (line) => `Ligne ${line} : END_WHILE manquante`,
    errMissingEndFor: (line) => `Ligne ${line} : END_FOR manquante`,
    errUnexpectedBlock: (line, raw) => `Ligne ${line} : mot-clé de bloc inattendu : ${raw}`,
    errSyntax: (line, raw) => `Ligne ${line} : instruction invalide ou non prise en charge : ${raw}`,
    errUnknownType: (line, type) => `Ligne ${line} : type non pris en charge (${type}). Types valides : NUMBER, STRING, BOOLEAN`,
    errDuplicateVar: (line, name) => `Ligne ${line} : la variable ${name} est déjà déclarée`,
    errBadExpr: (expr) => `Expression non autorisée ou invalide : ${expr}`,
    errDivZero: "Erreur mathématique : division par zéro interdite",
    errMathDomain: "Erreur mathématique : résultat hors domaine (NaN ou Infinity)",
    errUndeclared: (name) => `Variable non déclarée : ${name}`,
    errUninitialized: (name) => `La variable ${name} est utilisée avant d'être initialisée`,
    errTypeMismatch: (name, expected, actual) => `Type incompatible pour ${name} : attendu ${expected}, reçu ${actual}`,
    errReadCancel: "Saisie annulée",
    promptRead: (name, type) => `Entrez une valeur pour ${name} (${type}) :`,
    errLoopLimit: (kind) => `La boucle ${kind} a dépassé la limite (${MAX_LOOP_ITERATIONS} itérations)`,
    errForBounds: "Les bornes de la boucle FOR doivent être des nombres",
    errRuntime: (line, msg) => `Erreur d'exécution (Ligne ${line}) : ${msg}`,
    errOpenFile: (msg) => `Impossible d'ouvrir le fichier : ${msg}`
  }
};

/* =========================================================
   2. حالة التطبيق والمحلل اللغوي (Parser)
   ========================================================= */
let lang = "ar";
let vars = {}; // { name: { value: any, type: "NUMBER"|"STRING"|"BOOLEAN" } }
let output = [];
let executionQueue = [];
let activeLine = null;
let activeNodeKey = null;
let customNodePositions = {};
let pendingReadResolver = null;
let isRunningAll = false;

const mathHelpers = {
  sqrt: Math.sqrt,
  abs: Math.abs,
  floor: Math.floor,
  ceil: Math.ceil,
  round: Math.round,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  random: Math.random,
  pow: Math.pow,
  min: Math.min,
  max: Math.max
};

function t() {
  return i18n[lang];
}

function setStatus(msg) {
  $("status").textContent = msg;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function splitCodeAndComment(rawLine) {
  let inStr = false;
  for (let i = 0; i < rawLine.length - 1; i++) {
    if (rawLine[i] === '"') inStr = !inStr;
    if (!inStr && rawLine[i] === "/" && rawLine[i + 1] === "/") {
      return {
        code: rawLine.slice(0, i).trim(),
        comment: rawLine.slice(i).trim()
      };
    }
  }
  return { code: rawLine.trim(), comment: "" };
}

function parseAlgorithm(src) {
  if (!/\bBEGIN\b/i.test(src) || !/\bEND\b/i.test(src)) {
    throw new Error(t().errMissingBeginEnd);
  }

  const lines = src
    .split(/\r?\n/)
    .map((raw, idx) => ({
      code: splitCodeAndComment(raw).code,
      line: idx + 1
    }))
    .filter((item) => item.code.length > 0);

  let pos = 0;
  const declaredNames = new Set();

  function parseBlock(stopTokens = [], scopePath = "root") {
    const nodes = [];
    let localIndex = 0;

    while (pos < lines.length) {
      const { code, line } = lines[pos];
      const upper = code.toUpperCase();

      if (stopTokens.some((tok) => upper === tok || upper.startsWith(tok + " "))) {
        break;
      }

      pos++;

      if (/^(VARIABLES|VAR|BEGIN|END)$/i.test(code)) {
        continue;
      }

      const key = `${scopePath}.${localIndex++}`;
      let m;

      // IF (cond) THEN ... [ELSE IF (cond2) THEN ...] [ELSE ...] END_IF
      if ((m = code.match(/^IF\s*\((.+)\)\s*THEN$/i))) {
        const branches = [];
        const firstCond = m[1].trim();
        const firstBody = parseBlock(["ELSE IF", "ELSE", "END_IF"], `${key}.if0`);
        branches.push({ cond: firstCond, body: firstBody, line, branchKey: `${key}.if0` });

        let branchIdx = 1;
        while (pos < lines.length && /^ELSE\s+IF\s*\((.+)\)\s*THEN$/i.test(lines[pos].code)) {
          const elifLine = lines[pos].line;
          const elifMatch = lines[pos].code.match(/^ELSE\s+IF\s*\((.+)\)\s*THEN$/i);
          pos++;
          const elifBody = parseBlock(["ELSE IF", "ELSE", "END_IF"], `${key}.if${branchIdx}`);
          branches.push({
            cond: elifMatch[1].trim(),
            body: elifBody,
            line: elifLine,
            branchKey: `${key}.if${branchIdx}`
          });
          branchIdx++;
        }

        let elseBody = [];
        if (pos < lines.length && /^ELSE$/i.test(lines[pos].code)) {
          pos++;
          elseBody = parseBlock(["END_IF"], `${key}.else`);
        }

        if (pos >= lines.length || !/^END_IF$/i.test(lines[pos].code)) {
          throw new Error(t().errMissingEndIf(line));
        }
        pos++;
        nodes.push({ kind: "if", key, branches, elseBody, line });
        continue;
      }

      // WHILE (cond) DO ... END_WHILE
      if ((m = code.match(/^WHILE\s*\((.+)\)(?:\s+DO)?$/i))) {
        const cond = m[1].trim();
        const body = parseBlock(["END_WHILE"], `${key}.while`);
        if (pos >= lines.length || !/^END_WHILE$/i.test(lines[pos].code)) {
          throw new Error(t().errMissingEndWhile(line));
        }
        pos++;
        nodes.push({ kind: "while", key, cond, body, line });
        continue;
      }

      // FOR var FROM start TO end ... END_FOR
      if ((m = code.match(/^FOR\s+([A-Za-z_]\w*)\s+FROM\s+(.+?)\s+TO\s+(.+)$/i))) {
        const varName = m[1];
        const startExpr = m[2].trim();
        const endExpr = m[3].trim();
        const body = parseBlock(["END_FOR"], `${key}.for`);
        if (pos >= lines.length || !/^END_FOR$/i.test(lines[pos].code)) {
          throw new Error(t().errMissingEndFor(line));
        }
        pos++;
        nodes.push({ kind: "for", key, varName, startExpr, endExpr, body, line });
        continue;
      }

      // تصريح متغير: A : NUMBER
      if ((m = code.match(/^([A-Za-z_]\w*)\s*:\s*([A-Za-z_]\w*)$/i))) {
        const name = m[1];
        const varType = m[2].toUpperCase();
        if (!ALLOWED_TYPES.has(varType)) {
          throw new Error(t().errUnknownType(line, varType));
        }
        if (declaredNames.has(name)) {
          throw new Error(t().errDuplicateVar(line, name));
        }
        declaredNames.add(name);
        nodes.push({ kind: "decl", key, name, varType, line });
        continue;
      }

      // قراءة: READ A
      if ((m = code.match(/^READ\s+([A-Za-z_]\w*)$/i))) {
        nodes.push({ kind: "read", key, name: m[1], line });
        continue;
      }

      // طباعة: PRINT expr
      if ((m = code.match(/^PRINT\s+(.+)$/i))) {
        nodes.push({ kind: "print", key, expr: m[1].trim(), line });
        continue;
      }

      // إسناد: A = expr
      if ((m = code.match(/^([A-Za-z_]\w*)\s*=(?!=)\s*(.+)$/))) {
        nodes.push({ kind: "assign", key, name: m[1], expr: m[2].trim(), line });
        continue;
      }

      if (/^(ELSE|ELSE\s+IF|END_IF|END_WHILE|END_FOR)$/i.test(code)) {
        throw new Error(t().errUnexpectedBlock(line, code));
      }

      throw new Error(t().errSyntax(line, code));
    }
    return nodes;
  }

  const ast = parseBlock();
  if (!ast.length) {
    throw new Error(t().errNoExecutable);
  }
  return ast;
}

function getValueType(val) {
  if (typeof val === "number") return "NUMBER";
  if (typeof val === "string") return "STRING";
  if (typeof val === "boolean") return "BOOLEAN";
  return "UNKNOWN";
}

function validateAndCoerceValue(varName, expectedType, rawVal) {
  const actualType = getValueType(rawVal);
  if (expectedType === "NUMBER") {
    if (actualType !== "NUMBER" || !Number.isFinite(rawVal)) {
      throw new Error(t().errTypeMismatch(varName, "NUMBER", actualType));
    }
    return rawVal;
  }
  if (expectedType === "STRING") {
    if (actualType !== "STRING") {
      throw new Error(t().errTypeMismatch(varName, "STRING", actualType));
    }
    return rawVal;
  }
  if (expectedType === "BOOLEAN") {
    if (actualType !== "BOOLEAN") {
      throw new Error(t().errTypeMismatch(varName, "BOOLEAN", actualType));
    }
    return rawVal;
  }
  return rawVal;
}

function evalExpression(expr, env) {
  let jsExpr = expr
    .trim()
    .replace(/\bAND\b/gi, "&&")
    .replace(/\bOR\b/gi, "||")
    .replace(/\bNOT\b/gi, "!")
    .replace(/<>/g, "!=")
    .replace(/(?<![<>=!])=(?!=)/g, "==")
    .replace(/\bTRUE\b/gi, "true")
    .replace(/\bFALSE\b/gi, "false")
    .replace(/\bMOD\b/gi, "%");

  const strings = [];
  jsExpr = jsExpr.replace(/"([^"]*)"/g, (_, str) => {
    const idx = strings.length;
    strings.push(JSON.stringify(str));
    return `__STR_${idx}__`;
  });

  if (!/^[\w\s+\-*/%().,!<>=&|]+$/.test(jsExpr)) {
    throw new Error(t().errBadExpr(expr));
  }

  // التحقق من استخدام متغيرات مهيأة قبل القراءة
  const identifiers = jsExpr.match(/\b[A-Za-z_]\w*\b/g) || [];
  const reserved = new Set(["true", "false", ...Object.keys(mathHelpers)]);
  for (const id of identifiers) {
    if (/^__STR_\d+__$/.test(id) || reserved.has(id)) continue;
    if (!(id in env)) {
      throw new Error(t().errUndeclared(id));
    }
    if (env[id].value === null || env[id].value === undefined) {
      throw new Error(t().errUninitialized(id));
    }
  }

  jsExpr = jsExpr.replace(/__STR_(\d+)__/g, (_, idx) => strings[Number(idx)]);

  const varKeys = Object.keys(env);
  const helperKeys = Object.keys(mathHelpers);
  const argNames = [...varKeys, ...helperKeys];
  const argValues = [...varKeys.map((k) => env[k].value), ...helperKeys.map((k) => mathHelpers[k])];

  let result;
  try {
    const fn = new Function(...argNames, `"use strict"; return (${jsExpr});`);
    result = fn(...argValues);
  } catch {
    throw new Error(t().errBadExpr(expr));
  }

  if (typeof result === "number") {
    if (result === Infinity || result === -Infinity) {
      throw new Error(t().errDivZero);
    }
    if (Number.isNaN(result)) {
      throw new Error(t().errMathDomain);
    }
  }
  return result;
}

/* =========================================================
   3. محرك التنفيذ الديناميكي وإدخال READ المدمج
   ========================================================= */
function cancelPendingRead() {
  if (pendingReadResolver) {
    const rejectFn = pendingReadResolver.reject;
    pendingReadResolver = null;
    rejectFn(new Error(t().errReadCancel));
  }
  $("readPromptBox").classList.add("hidden");
  $("readPromptInput").value = "";
}

function requestInlineRead(varName, expectedType) {
  return new Promise((resolve, reject) => {
    pendingReadResolver = { resolve, reject, varName, expectedType };
    $("readPromptLabel").textContent = t().promptRead(varName, expectedType);
    $("readPromptInput").value = "";
    $("readPromptBox").classList.remove("hidden");
    setStatus(t().statusWaitingInput);
    $("readPromptInput").focus();
  });
}

function parseReadInput(rawInput, expectedType) {
  const trimmed = rawInput.trim();
  if (expectedType === "NUMBER") {
    const num = Number(trimmed);
    if (trimmed === "" || !Number.isFinite(num)) {
      throw new Error(t().errTypeMismatch("", "NUMBER", "STRING"));
    }
    return num;
  }
  if (expectedType === "BOOLEAN") {
    if (/^(true|1|vrai|نعم)$/i.test(trimmed)) return true;
    if (/^(false|0|faux|لا)$/i.test(trimmed)) return false;
    throw new Error(t().errTypeMismatch("", "BOOLEAN", "STRING"));
  }
  return rawInput;
}

$("readSubmitBtn").onclick = () => {
  if (!pendingReadResolver) return;
  const { resolve, reject, varName, expectedType } = pendingReadResolver;
  const val = $("readPromptInput").value;
  pendingReadResolver = null;
  $("readPromptBox").classList.add("hidden");
  try {
    const parsed = parseReadInput(val, expectedType);
    resolve(parsed);
  } catch (err) {
    reject(new Error(t().errTypeMismatch(varName, expectedType, "INVALID_INPUT")));
  }
};

$("readCancelBtn").onclick = () => {
  cancelPendingRead();
};

$("readPromptInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    $("readSubmitBtn").click();
  } else if (e.key === "Escape") {
    e.preventDefault();
    $("readCancelBtn").click();
  }
});

function resetExecutionState(resetOutputText = true) {
  cancelPendingRead();
  isRunningAll = false;
  executionQueue = [];
  vars = {};
  output = [];
  activeLine = null;
  activeNodeKey = null;
  $("error").classList.add("hidden");
  $("error").textContent = "";
  $("output").textContent = resetOutputText ? t().outReset : t().outEmpty;
  $("varTable").innerHTML = `<span class="muted">${esc(t().varsEmpty)}</span>`;
  highlightEditorLine(null);
  highlightFlowNode(null);
}

function enqueueNodes(nodes, loopCounters = new Map()) {
  for (const node of nodes) {
    executionQueue.push({
      line: node.line,
      nodeKey: node.key,
      run: async () => {
        if (node.kind === "decl") {
          vars[node.name] = { value: null, type: node.varType };
          return;
        }

        if (node.kind === "assign") {
          if (!(node.name in vars)) throw new Error(t().errUndeclared(node.name));
          const evaluated = evalExpression(node.expr, vars);
          vars[node.name].value = validateAndCoerceValue(node.name, vars[node.name].type, evaluated);
          return;
        }

        if (node.kind === "print") {
          const val = evalExpression(node.expr, vars);
          output.push(String(val));
          return;
        }

        if (node.kind === "read") {
          if (!(node.name in vars)) throw new Error(t().errUndeclared(node.name));
          const val = await requestInlineRead(node.name, vars[node.name].type);
          vars[node.name].value = validateAndCoerceValue(node.name, vars[node.name].type, val);
          return;
        }

        if (node.kind === "if") {
          for (const br of node.branches) {
            const condVal = Boolean(evalExpression(br.cond, vars));
            if (condVal) {
              enqueueFront(br.body, loopCounters);
              return;
            }
          }
          if (node.elseBody.length) {
            enqueueFront(node.elseBody, loopCounters);
          }
          return;
        }

        if (node.kind === "while") {
          const condResult = Boolean(evalExpression(node.cond, vars));
          if (!condResult) {
            loopCounters.delete(node);
            return;
          }
          const count = (loopCounters.get(node) || 0) + 1;
          if (count > MAX_LOOP_ITERATIONS) {
            throw new Error(t().errLoopLimit("WHILE"));
          }
          loopCounters.set(node, count);
          enqueueFront([...node.body, node], loopCounters);
          return;
        }

        if (node.kind === "for") {
          let state = loopCounters.get(node);
          if (!state) {
            if (!(node.varName in vars)) throw new Error(t().errUndeclared(node.varName));
            if (vars[node.varName].type !== "NUMBER") {
              throw new Error(t().errTypeMismatch(node.varName, "NUMBER", vars[node.varName].type));
            }
            const startVal = Number(evalExpression(node.startExpr, vars));
            const endVal = Number(evalExpression(node.endExpr, vars));
            if (!Number.isFinite(startVal) || !Number.isFinite(endVal)) {
              throw new Error(t().errForBounds);
            }
            const step = startVal <= endVal ? 1 : -1;
            state = { current: startVal, end: endVal, step, iterations: 0 };
            loopCounters.set(node, state);
          }

          const shouldContinue = state.step > 0 ? state.current <= state.end : state.current >= state.end;
          if (!shouldContinue) {
            loopCounters.delete(node);
            return;
          }

          state.iterations += 1;
          if (state.iterations > MAX_LOOP_ITERATIONS) {
            throw new Error(t().errLoopLimit("FOR"));
          }

          vars[node.varName].value = state.current;
          const nextState = { ...state, current: state.current + state.step };
          const nextStepAction = {
            line: node.line,
            nodeKey: node.key,
            run: async () => {
              loopCounters.set(node, nextState);
              enqueueFront([node], loopCounters);
            }
          };

          const bodyActions = buildActionsForNodes(node.body, loopCounters);
          executionQueue.unshift(...bodyActions, nextStepAction);
        }
      }
    });
  }
}

function buildActionsForNodes(nodes, loopCounters) {
  const saved = executionQueue;
  executionQueue = [];
  enqueueNodes(nodes, loopCounters);
  const built = executionQueue;
  executionQueue = saved;
  return built;
}

function enqueueFront(nodes, loopCounters) {
  const built = buildActionsForNodes(nodes, loopCounters);
  executionQueue.unshift(...built);
}

function prepareExecution() {
  cancelPendingRead();
  $("error").classList.add("hidden");
  $("error").textContent = "";
  vars = {};
  output = [];
  executionQueue = [];
  activeLine = null;
  activeNodeKey = null;

  try {
    const ast = parseAlgorithm($("source").value);
    enqueueNodes(ast);
    renderVars();
    renderOutput();
    return true;
  } catch (err) {
    showError(err.message);
    return false;
  }
}

async function stepOnce() {
  if (pendingReadResolver) return false;
  if (!executionQueue.length) {
    setStatus(t().statusDone);
    return false;
  }

  const action = executionQueue.shift();
  activeLine = action.line;
  activeNodeKey = action.nodeKey;
  highlightEditorLine(activeLine);
  highlightFlowNode(activeNodeKey);

  try {
    await action.run();
    renderVars();
    renderOutput();
    if (!executionQueue.length) {
      setStatus(t().statusDone);
    } else {
      setStatus(`L${action.line} · ${t().statusReady}`);
    }
    return true;
  } catch (err) {
    isRunningAll = false;
    showError(t().errRuntime(action.line, err.message));
    return false;
  }
}

async function runAll() {
  if (pendingReadResolver) return;
  if (!prepareExecution()) return;
  isRunningAll = true;
  let guard = 0;

  while (executionQueue.length > 0 && isRunningAll) {
    if (++guard > MAX_LOOP_ITERATIONS * 12) {
      isRunningAll = false;
      showError(t().errLoopLimit("PROGRAM"));
      return;
    }
    const ok = await stepOnce();
    if (!ok) {
      isRunningAll = false;
      return;
    }
  }
  isRunningAll = false;
  setStatus(t().statusDone);
}

function showError(msg) {
  $("error").textContent = msg;
  $("error").classList.remove("hidden");
}

function renderVars() {
  const keys = Object.keys(vars);
  $("varTable").innerHTML = keys.length
    ? keys
        .map(
          (k) =>
            `<div class="varrow">
              <span>${esc(k)} <span class="vartype">${esc(vars[k].type)}</span></span>
              <b>${esc(String(vars[k].value ?? "—"))}</b>
            </div>`
        )
        .join("")
    : `<span class="muted">${esc(t().varsEmpty)}</span>`;
}

function renderOutput() {
  $("output").textContent = output.length ? output.join("\n") : t().outEmpty;
}

/* =========================================================
   4. تمييز الأسطر في المحرر والقفز من المخطط
   ========================================================= */
function highlightEditorLine(lineNumber) {
  const bar = $("activeLineBar");
  if (!lineNumber || lineNumber < 1) {
    bar.classList.add("hidden");
    return;
  }
  const topOffset = EDITOR_PADDING_TOP + (lineNumber - 1) * LINE_HEIGHT_PX - $("source").scrollTop;
  bar.style.top = `${topOffset}px`;
  bar.classList.remove("hidden");
}

function jumpToEditorLine(lineNumber) {
  if (!lineNumber || lineNumber > 9000) return;
  const textTab = document.querySelector('.tab[data-tab="text"]');
  textTab.click();

  const lines = $("source").value.split("\n");
  let startChar = 0;
  for (let i = 0; i < Math.min(lineNumber - 1, lines.length); i++) {
    startChar += lines[i].length + 1;
  }
  const endChar = startChar + (lines[lineNumber - 1]?.length || 0);

  $("source").focus();
  $("source").setSelectionRange(startChar, endChar);
  const targetScroll = Math.max(0, (lineNumber - 4) * LINE_HEIGHT_PX);
  $("source").scrollTop = targetScroll;
  $("lineNums").scrollTop = targetScroll;
  activeLine = lineNumber;
  highlightEditorLine(lineNumber);
}

/* =========================================================
   5. المخطط الانسيابي الهرمي بأشكال هندسية قياسية
   ========================================================= */
let flowGraph = { nodes: [], edges: [] };

function buildFlowGraph(ast) {
  const nodes = [];
  const edges = [];

  nodes.push({ key: "start", label: "BEGIN", shape: "terminal", line: 1 });

  function connect(fromKey, toKey, label = "") {
    if (!fromKey || !toKey) return;
    edges.push({ from: fromKey, to: toKey, label });
  }

  function walkSequence(seqNodes, incomingList) {
    let currentIncoming = incomingList; // [{ key, label }]

    for (const n of seqNodes) {
      if (n.kind === "if") {
        let branchIncoming = currentIncoming;
        const exits = [];

        n.branches.forEach((br, idx) => {
          const dKey = br.branchKey;
          const prefix = idx === 0 ? "IF" : "ELSE IF";
          nodes.push({
            key: dKey,
            label: `${prefix} (${br.cond})`,
            shape: "decision",
            line: br.line
          });

          for (const inc of branchIncoming) {
            connect(inc.key, dKey, inc.label);
          }

          if (br.body.length) {
            const bodyExits = walkSequence(br.body, [{ key: dKey, label: "TRUE" }]);
            exits.push(...bodyExits);
          } else {
            exits.push({ key: dKey, label: "TRUE" });
          }

          branchIncoming = [{ key: dKey, label: "FALSE" }];
        });

        if (n.elseBody.length) {
          const elseExits = walkSequence(n.elseBody, branchIncoming);
          exits.push(...elseExits);
        } else {
          exits.push(...branchIncoming);
        }

        currentIncoming = exits;
      } else if (n.kind === "while") {
        nodes.push({
          key: n.key,
          label: `WHILE (${n.cond})`,
          shape: "decision",
          line: n.line
        });
        for (const inc of currentIncoming) {
          connect(inc.key, n.key, inc.label);
        }

        if (n.body.length) {
          const bodyExits = walkSequence(n.body, [{ key: n.key, label: "TRUE" }]);
          for (const ex of bodyExits) {
            connect(ex.key, n.key, ex.label || "LOOP");
          }
        }
        currentIncoming = [{ key: n.key, label: "FALSE" }];
      } else if (n.kind === "for") {
        nodes.push({
          key: n.key,
          label: `FOR ${n.varName}: ${n.startExpr}..${n.endExpr}`,
          shape: "decision",
          line: n.line
        });
        for (const inc of currentIncoming) {
          connect(inc.key, n.key, inc.label);
        }

        if (n.body.length) {
          const bodyExits = walkSequence(n.body, [{ key: n.key, label: "DO" }]);
          for (const ex of bodyExits) {
            connect(ex.key, n.key, ex.label || "NEXT");
          }
        }
        currentIncoming = [{ key: n.key, label: "DONE" }];
      } else {
        let label = "";
        let shape = "process";
        if (n.kind === "decl") {
          label = `${n.name} : ${n.varType}`;
          shape = "process";
        } else if (n.kind === "assign") {
          label = `${n.name} = ${n.expr}`;
          shape = "process";
        } else if (n.kind === "read") {
          label = `READ ${n.name}`;
          shape = "io";
        } else if (n.kind === "print") {
          label = `PRINT ${n.expr}`;
          shape = "io";
        }

        nodes.push({ key: n.key, label, shape, line: n.line });
        for (const inc of currentIncoming) {
          connect(inc.key, n.key, inc.label);
        }
        currentIncoming = [{ key: n.key, label: "" }];
      }
    }

    return currentIncoming;
  }

  const finalExits = walkSequence(ast, [{ key: "start", label: "" }]);
  nodes.push({ key: "end", label: "END", shape: "terminal", line: 9999 });
  for (const ex of finalExits) {
    connect(ex.key, "end", ex.label);
  }

  return { nodes, edges };
}

function getNodeDimensions(shape) {
  if (shape === "terminal") return { w: 150, h: 44 };
  if (shape === "decision") return { w: 220, h: 68 };
  if (shape === "io") return { w: 210, h: 48 };
  return { w: 200, h: 46 };
}

/* خوارزمية تخطيط شجري/طبقي لتوزيع العقد والتفرعات بوضوح */
function computeHierarchicalPositions(nodes, edges) {
  const inDegree = new Map();
  const adj = new Map();
  nodes.forEach((n) => {
    inDegree.set(n.key, 0);
    adj.set(n.key, []);
  });

  // تجاهل الروابط الخلفية للحلقات أثناء حساب المستويات الهرمية
  const visited = new Set();
  const recStack = new Set();
  const forwardEdges = [];

  function dfs(u) {
    visited.add(u);
    recStack.add(u);
    for (const e of edges.filter((x) => x.from === u)) {
      if (!visited.has(e.to)) {
        forwardEdges.push(e);
        dfs(e.to);
      } else if (!recStack.has(e.to)) {
        forwardEdges.push(e);
      }
    }
    recStack.delete(u);
  }
  if (nodes.length) dfs(nodes[0].key);

  forwardEdges.forEach((e) => {
    adj.get(e.from)?.push(e);
    inDegree.set(e.to, (inDegree.get(e.to) || 0) + 1);
  });

  const level = new Map();
  const queue = [];
  nodes.forEach((n) => {
    if ((inDegree.get(n.key) || 0) === 0) {
      level.set(n.key, 0);
      queue.push(n.key);
    }
  });

  while (queue.length) {
    const u = queue.shift();
    const uLvl = level.get(u) || 0;
    for (const e of adj.get(u) || []) {
      const nextLvl = Math.max(level.get(e.to) || 0, uLvl + 1);
      level.set(e.to, nextLvl);
      inDegree.set(e.to, inDegree.get(e.to) - 1);
      if (inDegree.get(e.to) === 0) {
        queue.push(e.to);
      }
    }
  }

  // تجميع العقد حسب المستوى وتوزيعها أفقياً
  const layers = new Map();
  nodes.forEach((n) => {
    const l = level.get(n.key) ?? 0;
    if (!layers.has(l)) layers.set(l, []);
    layers.get(l).push(n);
  });

  const positions = {};
  const centerX = 480;
  const colSpacing = 260;
  const rowSpacing = 96;
  const topMargin = 34;

  for (const [lvl, layerNodes] of layers.entries()) {
    const totalWidth = (layerNodes.length - 1) * colSpacing;
    layerNodes.forEach((n, idx) => {
      const dim = getNodeDimensions(n.shape);
      const x = Math.max(24, centerX - totalWidth / 2 + idx * colSpacing - dim.w / 2);
      const y = topMargin + lvl * rowSpacing;
      positions[n.key] = { x, y };
    });
  }

  return positions;
}

function createShapeSvg(shape, w, h, key) {
  const isDark = document.body.classList.contains("dark");
  let fill = isDark ? "#1e293b" : "#ffffff";
  let stroke = isDark ? "#38bdf8" : "#0ea5e9";

  if (shape === "terminal") {
    fill = key === "start" ? (isDark ? "#062e22" : "#ecfdf5") : (isDark ? "#330c16" : "#fff1f2");
    stroke = key === "start" ? "#10b981" : "#f43f5e";
  } else if (shape === "decision") {
    fill = isDark ? "#2e1d05" : "#fffbeb";
    stroke = "#f59e0b";
  } else if (shape === "io") {
    fill = isDark ? "#0f2942" : "#f0f9ff";
    stroke = "#0284c7";
  }

  let shapeMarkup = "";
  if (shape === "terminal") {
    shapeMarkup = `<rect class="node-shape" x="1" y="1" width="${w - 2}" height="${h - 2}" rx="${h / 2}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  } else if (shape === "decision") {
    const pts = `${w / 2},1 ${w - 1},${h / 2} ${w / 2},${h - 1} 1,${h / 2}`;
    shapeMarkup = `<polygon class="node-shape" points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  } else if (shape === "io") {
    const skew = 16;
    const pts = `${skew},1 ${w - 1},1 ${w - skew},${h - 1} 1,${h - 1}`;
    shapeMarkup = `<polygon class="node-shape" points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  } else {
    shapeMarkup = `<rect class="node-shape" x="1" y="1" width="${w - 2}" height="${h - 2}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  }

  return `<svg class="node-shape-svg" viewBox="0 0 ${w} ${h}">${shapeMarkup}</svg>`;
}

function drawFlow(useSavedPositions = true) {
  const nodesLayer = $("flowNodes");
  const linksSvg = $("flowLinks");
  nodesLayer.innerHTML = "";
  linksSvg.innerHTML = "";

  try {
    const ast = parseAlgorithm($("source").value);
    flowGraph = buildFlowGraph(ast);

    const defaults = computeHierarchicalPositions(flowGraph.nodes, flowGraph.edges);
    if (!useSavedPositions) {
      customNodePositions = {};
    }

    flowGraph.nodes.forEach((node) => {
      const dim = getNodeDimensions(node.shape);
      const pos = customNodePositions[node.key] || defaults[node.key];
      const el = document.createElement("div");
      el.className = `flow-node ${node.shape} ${node.key}`;
      el.dataset.key = node.key;
      el.style.width = `${dim.w}px`;
      el.style.height = `${dim.h}px`;
      el.style.left = `${pos.x}px`;
      el.style.top = `${pos.y}px`;
      el.innerHTML = `${createShapeSvg(node.shape, dim.w, dim.h, node.key)}<span class="node-label">${esc(node.label)}</span>`;

      attachNodeInteraction(el, node);
      nodesLayer.appendChild(el);
    });

    adjustStageSize();
    renderFlowEdges();
    highlightFlowNode(activeNodeKey);
  } catch (err) {
    nodesLayer.innerHTML = `<div class="error" style="position:relative;margin:16px;">${esc(err.message)}</div>`;
  }
}

function adjustStageSize() {
  const stage = $("flowStage");
  let maxX = 960;
  let maxY = 740;
  document.querySelectorAll("#flowNodes .flow-node").forEach((el) => {
    const right = el.offsetLeft + el.offsetWidth + 110;
    const bottom = el.offsetTop + el.offsetHeight + 110;
    if (right > maxX) maxX = right;
    if (bottom > maxY) maxY = bottom;
  });
  stage.style.width = `${maxX}px`;
  stage.style.height = `${maxY}px`;
}

function attachNodeInteraction(el, node) {
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;
  let dragging = false;
  let moved = false;

  el.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragging = true;
    moved = false;
    el.classList.add("dragging");
    el.setPointerCapture(e.pointerId);
    startX = e.clientX;
    startY = e.clientY;
    origLeft = el.offsetLeft;
    origTop = el.offsetTop;
  });

  el.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
    const nextLeft = Math.max(12, origLeft + dx);
    const nextTop = Math.max(12, origTop + dy);
    el.style.left = `${nextLeft}px`;
    el.style.top = `${nextTop}px`;
    customNodePositions[node.key] = { x: nextLeft, y: nextTop };
    renderFlowEdges();
  });

  const stopDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    el.classList.remove("dragging");
    if (el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    adjustStageSize();
    renderFlowEdges();

    // إذا كان نقراً بدون سحب، ننتقل إلى السطر المقابل في المحرر
    if (!moved && node.line && node.line < 9000) {
      jumpToEditorLine(node.line);
    }
  };

  el.addEventListener("pointerup", stopDrag);
  el.addEventListener("pointercancel", stopDrag);
}

function getNodeElementByKey(key) {
  return document.querySelector(`#flowNodes .flow-node[data-key="${CSS.escape(key)}"]`);
}

function renderFlowEdges() {
  const svg = $("flowLinks");
  svg.innerHTML = "";

  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  const marker = document.createElementNS("http://www.w3.org/2000/svg", "marker");
  marker.setAttribute("id", "flowArrow");
  marker.setAttribute("viewBox", "0 0 10 10");
  marker.setAttribute("refX", "8");
  marker.setAttribute("refY", "5");
  marker.setAttribute("markerWidth", "6");
  marker.setAttribute("markerHeight", "6");
  marker.setAttribute("orient", "auto-start-reverse");

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M 0 1.5 L 8 5 L 0 8.5 z");
  path.setAttribute("fill", "#64748b");
  marker.appendChild(path);
  defs.appendChild(marker);
  svg.appendChild(defs);

  flowGraph.edges.forEach((edge) => {
    const fromEl = getNodeElementByKey(edge.from);
    const toEl = getNodeElementByKey(edge.to);
    if (!fromEl || !toEl) return;

    const x1 = fromEl.offsetLeft + fromEl.offsetWidth / 2;
    const y1 = fromEl.offsetTop + fromEl.offsetHeight;
    const x2 = toEl.offsetLeft + toEl.offsetWidth / 2;
    const y2 = toEl.offsetTop;

    const isBackEdge = y2 <= y1;
    let d;
    let lx;
    let ly;

    if (isBackEdge) {
      const sideOffset = Math.max(fromEl.offsetWidth, toEl.offsetWidth) * 0.6 + 52;
      const sideX = Math.max(x1, x2) + sideOffset;
      const startY = fromEl.offsetTop + fromEl.offsetHeight / 2;
      const endY = toEl.offsetTop + toEl.offsetHeight / 2;
      d = `M ${fromEl.offsetLeft + fromEl.offsetWidth} ${startY} L ${sideX} ${startY} L ${sideX} ${endY} L ${toEl.offsetLeft + toEl.offsetWidth} ${endY}`;
      lx = sideX + 6;
      ly = (startY + endY) / 2;
    } else {
      const midY = (y1 + y2) / 2;
      d = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
      lx = (x1 + x2) / 2 + 6;
      ly = midY - 4;
    }

    const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    line.setAttribute("d", d);
    line.setAttribute("fill", "none");
    line.setAttribute("stroke", "#64748b");
    line.setAttribute("stroke-width", "1.6");
    line.setAttribute("marker-end", "url(#flowArrow)");
    svg.appendChild(line);

    if (edge.label) {
      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", lx);
      text.setAttribute("y", ly);
      text.setAttribute("class", "edge-label");
      text.textContent = edge.label;
      svg.appendChild(text);
    }
  });
}

function highlightFlowNode(nodeKey) {
  document.querySelectorAll("#flowNodes .flow-node").forEach((el) => {
    el.classList.toggle("active-step", Boolean(nodeKey) && el.dataset.key === nodeKey);
  });
}

function exportFlowAsSvg() {
  if ($("flowPanel").classList.contains("hidden")) {
    drawFlow(true);
  }
  const stage = $("flowStage");
  const w = parseInt(stage.style.width, 10) || 960;
  const h = parseInt(stage.style.height, 10) || 740;

  const linksMarkup = $("flowLinks").innerHTML;
  let nodesMarkup = "";

  document.querySelectorAll("#flowNodes .flow-node").forEach((el) => {
    const x = el.offsetLeft;
    const y = el.offsetTop;
    const nw = el.offsetWidth;
    const nh = el.offsetHeight;
    const shapeSvg = el.querySelector("svg.node-shape-svg")?.innerHTML || "";
    const label = el.querySelector(".node-label")?.textContent || "";

    nodesMarkup += `<g transform="translate(${x},${y})">
      ${shapeSvg}
      <text x="${nw / 2}" y="${nh / 2 + 4}" text-anchor="middle" font-family="Consolas, monospace" font-size="12" fill="#0f172a">${esc(label)}</text>
    </g>`;
  });

  const fullSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="100%" height="100%" fill="#f8fafc"/>
  <style>.edge-label{font:600 11px Consolas,monospace;fill:#475569;}</style>
  ${linksMarkup}
  ${nodesMarkup}
</svg>`;

  const blob = new Blob([fullSvg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = ($("projectName").value || "organigramme") + ".svg";
  a.click();
  URL.revokeObjectURL(url);
  setStatus(t().statusSvgExported);
}

/* =========================================================
   6. المحرر، التنسيق مع التعليقات، الملفات، والترجمة
   ========================================================= */
function updateLineNumbers() {
  const count = $("source").value.split("\n").length;
  $("lineNums").textContent = Array.from({ length: count }, (_, i) => i + 1).join("\n");
}

function formatSourceCode() {
  const rawLines = $("source").value.split(/\r?\n/);
  let indent = 0;
  const formatted = [];

  for (const rawLine of rawLines) {
    const { code, comment } = splitCodeAndComment(rawLine);
    if (!code && !comment) continue;

    if (!code && comment) {
      formatted.push("  ".repeat(indent) + comment);
      continue;
    }

    const u = code.toUpperCase();
    if (/^(END|END_IF|END_WHILE|END_FOR|ELSE)$/i.test(u) || /^ELSE\s+IF\s*\(.+\)\s*THEN$/i.test(u)) {
      indent = Math.max(0, indent - 1);
    }

    const suffix = comment ? `  ${comment}` : "";
    formatted.push("  ".repeat(indent) + code + suffix);

    if (/^(BEGIN|ELSE)$/i.test(u) ||
        /^IF\s*\(.+\)\s*THEN$/i.test(u) ||
        /^ELSE\s+IF\s*\(.+\)\s*THEN$/i.test(u) ||
        /^WHILE\s*\(.+\)(?:\s+DO)?$/i.test(u) ||
        /^FOR\s+[A-Za-z_]\w*\s+FROM\s+.+\s+TO\s+.+$/i.test(u)) {
      indent += 1;
    }
  }

  $("source").value = formatted.join("\n");
  updateLineNumbers();
  highlightEditorLine(activeLine);
  setStatus(t().statusFormat);
  if (!$("flowPanel").classList.contains("hidden")) {
    drawFlow(true);
  }
}

$("source").value = sampleCode;
updateLineNumbers();

$("source").addEventListener("input", () => {
  updateLineNumbers();
  setStatus(t().statusUnsaved);
});

$("source").addEventListener("scroll", () => {
  $("lineNums").scrollTop = $("source").scrollTop;
  highlightEditorLine(activeLine);
});

$("sampleBtn").onclick = () => {
  $("source").value = sampleCode;
  customNodePositions = {};
  updateLineNumbers();
  resetExecutionState(false);
  setStatus(t().statusSample);
  if (!$("flowPanel").classList.contains("hidden")) drawFlow(false);
};

$("formatBtn").onclick = formatSourceCode;

$("runBtn").onclick = runAll;
$("stepBtn").onclick = async () => {
  if (pendingReadResolver) return;
  if (!executionQueue.length) {
    if (!prepareExecution()) return;
  }
  await stepOnce();
};
$("resetBtn").onclick = () => {
  resetExecutionState(true);
  setStatus(t().statusReady);
};

$("refreshFlow").onclick = () => drawFlow(true);
$("autoLayoutBtn").onclick = () => {
  drawFlow(false);
  setStatus(t().statusLayoutReset);
};
$("exportSvgBtn").onclick = exportFlowAsSvg;

document.querySelectorAll(".tab").forEach((tabBtn) => {
  tabBtn.onclick = () => {
    document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === tabBtn));
    $("textPanel").classList.toggle("hidden", tabBtn.dataset.tab !== "text");
    $("flowPanel").classList.toggle("hidden", tabBtn.dataset.tab !== "flow");
    if (tabBtn.dataset.tab === "flow") drawFlow(true);
  };
});

$("saveBtn").onclick = () => {
  const payload = {
    format: "AlgoStudio",
    version: 3,
    name: $("projectName").value,
    source: $("source").value,
    nodePositions: customNodePositions
  };
  try {
    localStorage.setItem("algostudio-last", JSON.stringify(payload));
    setStatus(t().statusSaved);
  } catch {
    setStatus(t().statusSaveFailed);
  }
};

$("newBtn").onclick = () => {
  if (!confirm(t().confirmNew)) return;
  $("source").value = newProjectTemplate;
  $("projectName").value = t().defaultProj;
  customNodePositions = {};
  updateLineNumbers();
  resetExecutionState(false);
  setStatus(t().statusReady);
  if (!$("flowPanel").classList.contains("hidden")) drawFlow(false);
};

$("downloadBtn").onclick = () => {
  const payload = {
    format: "AlgoStudio",
    version: 3,
    name: $("projectName").value,
    source: $("source").value,
    nodePositions: customNodePositions
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = ($("projectName").value || "algorithm") + ".algo";
  a.click();
  URL.revokeObjectURL(url);
};

$("openBtn").onclick = () => $("fileInput").click();

$("fileInput").onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const content = await file.text();
    if (/\.(alg|txt)$/i.test(file.name)) {
      $("source").value = content;
      $("projectName").value = file.name.replace(/\.(alg|txt)$/i, "");
      customNodePositions = {};
    } else {
      const parsed = JSON.parse(content);
      $("source").value = parsed.source ?? content;
      $("projectName").value = parsed.name || file.name.replace(/\.algo$/i, "");
      customNodePositions = parsed.nodePositions && typeof parsed.nodePositions === "object"
        ? parsed.nodePositions
        : {};
    }
    updateLineNumbers();
    resetExecutionState(false);
    setStatus(file.name);
    if (!$("flowPanel").classList.contains("hidden")) drawFlow(true);
  } catch (err) {
    showError(t().errOpenFile(err.message));
  }
  e.target.value = "";
};

$("themeBtn").onclick = () => {
  document.body.classList.toggle("dark");
  if (!$("flowPanel").classList.contains("hidden")) {
    drawFlow(true);
  }
};

function applyLanguage() {
  const d = t();
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  const textMap = [
    "appSubtitle", "newBtnText", "openBtnText", "saveBtnText", "downloadBtnText",
    "langBtnText", "projLabel", "tabTextLabel", "tabFlowLabel", "editorTitle",
    "editorSub", "sampleBtnText", "formatBtnText", "editorHint", "flowTitle",
    "flowSub", "exportSvgText", "autoLayoutText", "refreshFlowText", "flowHint",
    "execTitle", "execSub", "runBtnText", "stepBtnText", "resetBtnText", "outLabel",
    "varsLabel", "helpTitle", "helpNote", "footerText"
  ];

  for (const id of textMap) {
    if ($(id)) $(id).textContent = d[id];
  }

  renderVars();
  renderOutput();
}

$("langBtn").onclick = () => {
  lang = lang === "ar" ? "fr" : "ar";
  applyLanguage();
  setStatus(t().langChanged);
};

try {
  const saved = JSON.parse(localStorage.getItem("algostudio-last"));
  if (saved && typeof saved.source === "string") {
    $("source").value = saved.source;
    if (saved.name) $("projectName").value = saved.name;
    if (saved.nodePositions && typeof saved.nodePositions === "object") {
      customNodePositions = saved.nodePositions;
    }
    updateLineNumbers();
  }
} catch {}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}