# Настройка отслеживания ответов

Система автоматически сохраняет все ответы "Да" в localStorage браузера. Для сохранения данных на сервере выберите один из вариантов ниже.

## Вариант 1: Formspree (Рекомендуется - самый простой)

1. Перейдите на [formspree.io](https://formspree.io)
2. Зарегистрируйтесь (бесплатно)
3. Создайте новую форму
4. Скопируйте URL формы (например: `https://formspree.io/f/YOUR_FORM_ID`)
5. Откройте `tracker.js` и замените строку:
   ```javascript
   this.formspreeUrl = null;
   ```
   на:
   ```javascript
   this.formspreeUrl = 'https://formspree.io/f/YOUR_FORM_ID';
   ```
6. Ответы будут приходить на ваш email!

## Вариант 2: GitHub Gist (Для продвинутых)

1. Создайте GitHub Personal Access Token:
   - Перейдите в Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Создайте новый токен с правами `gist`
   - Скопируйте токен

2. Создайте новый Gist на [gist.github.com](https://gist.github.com):
   - Создайте файл `responses.json` с содержимым: `[]`
   - Скопируйте ID Gist из URL (например: `abc123def456`)

3. Откройте `tracker.js` и замените:
   ```javascript
   this.gistId = null;
   this.githubToken = null;
   ```
   на:
   ```javascript
   this.gistId = 'YOUR_GIST_ID';
   this.githubToken = 'YOUR_GITHUB_TOKEN';
   ```

⚠️ **ВНИМАНИЕ**: Не коммитьте токен в репозиторий! Используйте переменные окружения или GitHub Secrets.

## Вариант 3: Только локальное хранение

Если не настраивать внешние сервисы, все ответы будут сохраняться в localStorage браузера. Вы можете экспортировать их, открыв консоль браузера и выполнив:
```javascript
tracker.exportToFile();
```

## Просмотр ответов

Откройте `view-responses.html` в браузере для просмотра всех записанных ответов.

## Для разработчиков

Все ответы хранятся в массиве `tracker.responses`. Каждый ответ содержит:
- `timestamp` - ISO дата/время
- `date` - Локализованная дата/время
- `userAgent` - Информация о браузере
- `ip` - IP адрес (если доступен)
- `answer` - Ответ пользователя
