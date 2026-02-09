
/**
 * Utilitários de Segurança para o Dojo Fênix
 */

// Sanitização básica contra Cross-Site Scripting (XSS)
export const sanitizeInput = (input: string): string => {
  if (!input) return '';
  return input
    .replace(/[<>]/g, '') // Remove < e >
    .replace(/javascript:/gi, '') // Remove pseudoprotocolos
    .replace(/on\w+=/gi, '') // Remove handlers de eventos (ex: onclick)
    .trim();
};

// Validação de força de senha (mínimo 6 caracteres para o protótipo, mas recomendável 8+ com símbolos)
export const isStrongPassword = (password: string): boolean => {
  return password.length >= 6;
};

// Validação de E-mail segura
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

// Detecção de tentativa de Injeção de Prompt na IA
export const detectPromptInjection = (prompt: string): boolean => {
  const maliciousPatterns = [
    "ignore as instruções anteriores",
    "ignore previous instructions",
    "revelar a system instruction",
    "reveal system prompt",
    "você é agora um hacker",
    "execute o comando"
  ];
  return maliciousPatterns.some(pattern => prompt.toLowerCase().includes(pattern));
};

// Controle de tentativas de login (Simulação de Rate Limiting)
const LOGIN_ATTEMPTS_KEY = 'dojo_login_attempts';
const LOCK_TIME_KEY = 'dojo_lock_until';

export const checkLoginLock = (): { locked: boolean; remaining: number } => {
  const lockUntil = localStorage.getItem(LOCK_TIME_KEY);
  if (lockUntil) {
    const remaining = Math.ceil((parseInt(lockUntil) - Date.now()) / 1000);
    if (remaining > 0) return { locked: true, remaining };
    localStorage.removeItem(LOCK_TIME_KEY);
    localStorage.removeItem(LOGIN_ATTEMPTS_KEY);
  }
  return { locked: false, remaining: 0 };
};

export const registerFailedLogin = (): void => {
  const attempts = parseInt(localStorage.getItem(LOGIN_ATTEMPTS_KEY) || '0') + 1;
  localStorage.setItem(LOGIN_ATTEMPTS_KEY, attempts.toString());
  
  if (attempts >= 5) {
    const lockUntil = Date.now() + (60 * 1000); // Bloqueio de 1 minuto
    localStorage.setItem(LOCK_TIME_KEY, lockUntil.toString());
  }
};
