// Описываем структуру Стек
class MyStack {
    constructor() {
        // Мы используем обычный массив как основу для хранения данных
        this.items = [];
    }

    // 1. empty - проверка: пуст стек или нет
    isEmpty() {
        // Если длина массива 0, значит стек пуст (вернет true)
        return this.items.length === 0;
    }

    // 2. push - вставка нового элемента (всегда в конец массива)
    push(element) {
        this.items.push(element);
        console.log(`Добавлен элемент: ${element}`);
    }

    // 3. pop - удаление элемента с вершины
    pop() {
        if (this.isEmpty()) {
            return "Стек пуст";
        }
        // Метод pop() удаляет последний элемент массива
        return this.items.pop();
    }


    // 4. peek() - просто смотрим на верхний элемент, не удаляя его
    peek() {
        if (this.isEmpty()) {
            return "Стек пуст";
        }
        // Вершина - это последний элемент массива (индекс: длина - 1)
        return this.items[this.items.length - 1];
    }

    // 5. search(element) - ищем элемент и возвращаем позицию от вершины
    search(element) {
        // Проходим циклом с конца массива (с вершины) к началу
        // i -- это текущий индекс в массиве
        for (let i = this.items.length - 1; i >= 0; i--) {
            if (this.items[i] === element) {
                // Позиция от вершины: если элемент на самом верху, это 1
                return this.items.length - i;
            }
        }
        // Если дошли до конца и не нашли - возвращаем -1
        return -1;
    }
}

// проверка
// Создаем экземпляр нашего стека
const stack = new MyStack();

stack.push(10); // Позиция 3
stack.push(20); // Позиция 2
stack.push(30); // Позиция 1 (Вершина)

console.log("Что на вершине?", stack.peek()); // Выведет 30
console.log("Позиция числа 20 от вершины:", stack.search(20)); // Выведет 2
console.log("Удаляем элемент:", stack.pop()); // Удалит 30
console.log("Новая вершина:", stack.peek()); // Выведет 20