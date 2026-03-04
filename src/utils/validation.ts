export function validateEmail(email: unknown): string | null {
  if (typeof email !== 'string' || !email) {
    return 'no email provided';
  }
  if (!email.includes('@')) {
    return 'proper email format not followed';
  }
  return null;
}

export function validatePassword(password: unknown): string | null {
  if (typeof password !== 'string' || !password) {
    return 'no password provided';
  }
  if (password.length <= 10) {
    return 'password too short';
  }
  return null;
}

export function validateNoteFields(title: unknown, content: unknown): string | null {
  if (typeof title !== 'string' || !title || typeof content !== 'string' || !content) {
    return 'no title or content found';
  }
  return null;
}

