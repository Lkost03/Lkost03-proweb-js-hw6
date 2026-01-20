let arr = []
while (true) {
    let text = prompt("Введите команду")
    if (text === "stop") {
        break
    }
    let parts = text.split(", ")

    let command = parts[0]
    let name = parts[1]
    if (command === "add") {
        arr.push(name)
    }
    else if (command === "del") {
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === name) {
                arr.splice(i, 1)
                break
            }
        }
    }
    console.log("Текущий массив:", arr)
}
console.log("Итоговый массив:", arr)


let array = [1,2,3,4,5,6,7,8,9,10,11]
let arrayFirst = array.filter((a,b) => a % 2 == 0)
let arraySecond = array.filter((a,b) => a % 2 == 1)
console.log(arrayFirst)
console.log(arraySecond)