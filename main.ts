import {Gender, task1} from "./task1";
import {validateForm, ValidationRules, FormData} from "./task2";
import {ProcessingType, processValue} from "./task3";

// task1
console.log(task1("name", 20, ["hobby1", "hobby2", "hobby3"], Gender.MALE));

// task2
const form1: FormData = {
  username: "user",
  email: "qwerty@gmail.com",
  age: 20
}

const form2: FormData = {
  username: "",
  email: "",
  age: 0
}

const rules: ValidationRules = {
  username: (value: string) => value.length > 0,
  email: (value: string) => value.length > 0,
  age: (value: number) => value > 0
}

console.log(validateForm(form1, rules))
console.log(validateForm(form2, rules))

//task3
const value1: ProcessingType = "value"
const value2: ProcessingType = 10
const value3: ProcessingType = true

console.log(processValue(value1))
console.log(processValue(value2))
console.log(processValue(value3))