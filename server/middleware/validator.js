/**
 * Request Validation & Input Sanitization Middleware
 * Validates formats, sanitizes strings, and returns structured 422 HTTP errors.
 */

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export function validateRegister(req, res, next) {
  const errors = {};
  const { name, email, password } = req.body || {};

  // Name validation
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.name = 'Full name is required and must be at least 2 characters long.';
  }

  // Email validation
  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim().toLowerCase())) {
    errors.email = 'Please provide a valid, properly formatted email address.';
  }

  // Password validation
  if (!password || typeof password !== 'string' || password.length < 6) {
    errors.password = 'Password must be at least 6 characters long for security.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(422).json({
      success: false,
      error: 'Validation failed. Please verify your inputs.',
      details: errors
    });
  }

  // Sanitize trimmed inputs
  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  next();
}

export function validateLogin(req, res, next) {
  const errors = {};
  const { email, password } = req.body || {};

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim().toLowerCase())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!password || typeof password !== 'string' || !password.trim()) {
    errors.password = 'Password is required to authenticate.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(422).json({
      success: false,
      error: 'Invalid login credentials format.',
      details: errors
    });
  }

  req.body.email = email.trim().toLowerCase();
  next();
}

export function validateJournal(req, res, next) {
  const { text, mood } = req.body || {};
  const errors = {};

  if (!text || typeof text !== 'string' || !text.trim()) {
    errors.text = 'Reflection content is required.';
  }

  if (mood !== undefined) {
    const m = Number(mood);
    if (isNaN(m) || m < 1 || m > 5) {
      errors.mood = 'Mood value must be an integer between 1 (Drained) and 5 (Radiant).';
    }
  }

  if (Object.keys(errors).length > 0) {
    return res.status(422).json({
      success: false,
      error: 'Journal validation failed.',
      details: errors
    });
  }

  req.body.text = text.trim();
  next();
}

export function validateMoodLog(req, res, next) {
  const { mood, date } = req.body || {};
  const errors = {};

  const m = Number(mood);
  if (mood === undefined || isNaN(m) || m < 1 || m > 5) {
    errors.mood = 'Mood check-in requires a valid rating between 1 and 5.';
  }

  if (date !== undefined) {
    const isIsoDate = /^\d{4}-\d{2}-\d{2}$/.test(date);
    if (!isIsoDate || isNaN(new Date(date).getTime())) {
      errors.date = 'Date must be a valid ISO format string (YYYY-MM-DD).';
    }
  }

  if (Object.keys(errors).length > 0) {
    return res.status(422).json({
      success: false,
      error: 'Mood check-in validation failed.',
      details: errors
    });
  }

  next();
}
