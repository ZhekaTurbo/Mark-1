// Система отслеживания ответов для GitHub Pages
// Вариант 1: Использование Formspree (простой, бесплатный)
// Вариант 2: GitHub Gist API (требует токен)
// Вариант 3: Локальное хранение + экспорт

class ResponseTracker {
  constructor() {
    this.responses = this.loadFromLocalStorage();
    this.formspreeUrl = 'https://formspree.io/f/mqedpqva'; // Endpoint вашей формы Formspree
    this.gistId = null; // ID вашего Gist для хранения данных
    this.githubToken = null; // GitHub Personal Access Token (не храните в коде!)
  }

  // Загрузка из localStorage
  loadFromLocalStorage() {
    try {
      const stored = localStorage.getItem('valentine_responses');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  // Сохранение в localStorage
  saveToLocalStorage() {
    try {
      localStorage.setItem('valentine_responses', JSON.stringify(this.responses));
    } catch (e) {
      console.error('Не удалось сохранить в localStorage:', e);
    }
  }

  // Запись ответа
  async recordResponse(userInfo = {}) {
    const response = {
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleString('ru-RU'),
      userAgent: navigator.userAgent,
      ...userInfo
    };

    this.responses.push(response);
    this.saveToLocalStorage();

    // Попытка отправить на сервер (если настроено)
    try {
      await this.sendToFormspree(response);
    } catch (e) {
      console.log('Formspree не настроен или недоступен');
    }

    try {
      await this.sendToGist(response);
    } catch (e) {
      console.log('GitHub Gist не настроен или недоступен');
    }

    return response;
  }

  // Отправка через Formspree (бесплатный сервис)
  async sendToFormspree(response) {
    if (!this.formspreeUrl) return;

    const formData = new FormData();
    formData.append('timestamp', response.timestamp);
    formData.append('date', response.date);
    formData.append('message', 'Кто-то ответил "Да" на валентинку!');
    formData.append('answer', response.answer || 'Да');
    formData.append('userAgent', response.userAgent || navigator.userAgent || '');
    formData.append('uid', `${Date.now()}-${Math.random().toString(16).slice(2)}`);

    const res = await fetch(this.formspreeUrl, {
      method: 'POST',
      headers: {
        Accept: 'application/json'
      },
      body: formData
    });

    if (!res.ok) {
      console.error('Formspree error:', res.status, await res.text());
    }
  }

  // Отправка в GitHub Gist
  async sendToGist(response) {
    if (!this.gistId || !this.githubToken) return;

    const content = JSON.stringify(this.responses, null, 2);
    const base64Content = btoa(unescape(encodeURIComponent(content)));

    await fetch(`https://api.github.com/gists/${this.gistId}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `token ${this.githubToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        files: {
          'responses.json': {
            content: content
          }
        }
      })
    });
  }

  // Экспорт данных в файл
  exportToFile() {
    const dataStr = JSON.stringify(this.responses, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `valentine-responses-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  // Получить все ответы
  getResponses() {
    return this.responses;
  }

  // Получить количество ответов
  getCount() {
    return this.responses.length;
  }
}

// Экспорт для использования в index.html
if (typeof window !== 'undefined') {
  window.ResponseTracker = ResponseTracker;
}
