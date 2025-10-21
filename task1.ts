export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE'
}

export function task1(name: string, age: number, hobbies: string[], gender: Gender): string {
  return `${name}, ${age} лет, увлечения:${hobbies.map((h) => ` ${h}`)}, пол: ${gender === Gender.MALE ? 'мужской' : 'женский'}`;
}