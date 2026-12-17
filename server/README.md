# Products API Server

## 🛠 Встановлення

1. Перейдіть до папки сервера:
```bash
cd server
```

2. Встановіть залежності:
```bash
npm install
```

## 🚀 Запуск сервера

### Режим розробки (з автоматичним перезапуском):
```bash
npm run dev
```

### Продакшн режим:
```bash
npm start
```

Сервер запуститься на `http://localhost:3000`

## API Документація

Після запуску сервера, Swagger документація буде доступна за адресою:
- **Swagger UI**: http://localhost:3000/api-docs

## API Endpoints

### Базова інформація
- `GET /` - Загальна інформація про API
- `GET /health` - Health check

### Products CRUD
- `GET /api/products` - Отримати всі продукти
- `GET /api/products/:id` - Отримати продукт за ID
- `POST /api/products` - Створити новий продукт
- `PUT /api/products/:id` - Оновити продукт за ID
- `DELETE /api/products/:id` - Видалити продукт за ID

## Модель Product

```json
{
  "id": 1,
  "name": "Laptop",
  "price": 999.99
}
```

### Поля:
- `id` (integer) - Унікальний ідентифікатор (автоматично генерується)
- `name` (string) - Назва продукту (обов'язкове поле)
- `price` (number) - Ціна продукту (обов'язкове поле, позитивне число)

## Приклади використання

### 1. Отримати всі продукти
```bash
curl -X GET http://localhost:3000/api/products
```

### 2. Отримати продукт за ID
```bash
curl -X GET http://localhost:3000/api/products/1
```

### 3. Створити новий продукт
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Product",
    "price": 299.99
  }'
```

### 4. Оновити продукт
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Product",
    "price": 399.99
  }'
```

### 5. Видалити продукт
```bash
curl -X DELETE http://localhost:3000/api/products/1
```

## Тестування за допомогою Postman

1. Імпортуйте URL `http://localhost:3000/api-docs.json` в Postman
2. Або створіть нову колекцію з endpoints описаними вище

## Важливі зауваження

1. **Дані в пам'яті**: Всі дані зберігаються в пам'яті і втрачаються при перезапуску сервера
2. **Початкові дані**: При запуску автоматично створюється 10 тестових продуктів
3. **CORS**: Налаштований для роботи з Angular додатками на localhost:4200

## Конфігурація

### Змінити порт
Встановіть змінну середовища `PORT`:
```bash
PORT=8000 npm start
```

### Налаштування CORS
Змініть масив `origin` в файлі `server.js` для додавання нових доменів:
```javascript
cors({
  origin: ['http://localhost:4200', 'http://localhost:3000', 'https://yourapp.com'],
  // ...
})
```

## 📁 Структура проекту

```
server/
├── models/
│   └── Product.js          # Модель продукту з CRUD операціями
├── routes/
│   └── products.js         # Маршрути для API endpoints
├── package.json            # Залежності та скрипти
├── server.js              # Головний файл сервера
└── README.md              
```

## Обробка помилок

API повертає стандартні HTTP status codes:
- `200` - Успішний запит
- `201` - Ресурс створено
- `400` - Невірні дані запиту
- `404` - Ресурс не знайдено
- `500` - Помилка сервера

Приклад відповіді з помилкою:
```json
{
  "error": "Product not found"
}
```

## Використання з Angular

Для підключення Angular додатку використовуйте HttpClient:

```typescript
import { HttpClient } from '@angular/common/http';

const API_URL = 'http://localhost:3000/api/products';

// Отримати всі продукти
this.http.get(API_URL).subscribe(products => {
  console.log(products);
});
```
