export interface FormData {
  username: string;
  email: string;
  age: number;
}

export type ValidationRules = {
  [K in keyof FormData]: (value: FormData[K]) => boolean;
}

export function validateForm(form: FormData, rules: ValidationRules) {
  const keys = Object.keys(form);
  let result = {}
  for (const key of keys) {
    const isValid = rules[key](form[key]);
    const currentType = typeof form[key]
    if (currentType === 'string') {
      result[key] = isValid ? "" : `Поле ${key} не может быть пустым`
    } else {
      result[key] = isValid ? "" : `Поле ${key} не может быть меньше или равно 0`
    }
  }
  return result;
}