# Швейцарська Відповідність - TODO Список

## 🎯 Критичне (перед запуском)

### 1. HTTPS SSL Сертифікат ⚠️ ОБОВ'ЯЗКОВО
- [ ] Отримати SSL сертифікат для домену
- [ ] Налаштувати HTTPS на веб-сервері
- [ ] Перенаправлення HTTP на HTTPS
- [ ] Перевірка SSL у браузері

```bash
# Приклад з Let's Encrypt
certbot certonly --standalone -d yourdomain.ch
```

### 2. Email Configuration ⚠️ КРИТИЧНЕ
- [ ] Налаштувати SMTP сервер для відправки email
- [ ] Оновити `notifyOwner` функцію в `server/_core/notification.ts`
- [ ] Тестова відправка email при GDPR запитах
- [ ] Шаблони email для різних подій

```typescript
// Приклад для відправки email користувачеві:
async function sendUserEmail(email: string, subject: string, content: string) {
  // Реалізувати відправку email
}
```

### 3. Database Retention Cleanup ⚠️ КРИТИЧНЕ
- [ ] Налаштувати cron job для видалення старих даних
- [ ] Видалення резервацій старше 2 років
- [ ] Видалення чату старше 1 року
- [ ] Логування видалених записів

```bash
# Приклад cron job (daily в 3 AM):
0 3 * * * /usr/bin/node /app/scripts/cleanup-old-data.js
```

### 4. Production Environment Variables
- [ ] `SMTP_HOST` - хост email сервера
- [ ] `SMTP_PORT` - порт (25, 465, 587)
- [ ] `SMTP_USER` - користувач email
- [ ] `SMTP_PASS` - пароль email
- [ ] `SMTP_FROM_EMAIL` - адреса "від"
- [ ] `DATABASE_URL` - рядок з'єднання
- [ ] `NODE_ENV=production`

---

## 📋 Важне (в межах тижня)

### 5. Privacy Officer (DPO)
- [ ] Призначити Data Protection Officer (DPO) якщо потрібно
- [ ] Оновити Mentions Légales з DPO контактом
- [ ] Документація про обов'язки DPO

### 6. Legal Review
- [ ] Юридичний огляд Privacy Policy
- [ ] Юридичний огляд Terms of Service
- [ ] Юридичний огляд Legal Notice
- [ ] Консультація зі швейцарським адвокатом (рекомендовано)

### 7. Audit Logging
- [ ] Додати аудит лог для операцій з даними
- [ ] Логування всіх запитів на GDPR
- [ ] Логування видалень даних
- [ ] Архівування логів

### 8. Data Processing Agreement (DPA)
- [ ] Якщо використовується третій сервіс обробки - встановити DPA
- [ ] Перевірити AWS S3 DPA (якщо використовується)
- [ ] Перевірити хостинг DPA

### 9. Business Registration
- [ ] Перевірити реєстрацію компанії в Швейцарії
- [ ] UID (Unique Business Identification Number) в документах
- [ ] VAT реєстрація (якщо застосовується)

---

## 🛠️ Configuration

### 10. Update Notification System
**File**: `server/_core/notification.ts`

```typescript
// Поточно це просто логує, потребує реалізації
export async function notifyOwner(options: any) {
  // РЕАЛІЗУВАТИ ВІДПРАВКУ EMAIL
  console.log("[Notification]", options);
  
  // Приклад:
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  
  await transporter.sendMail({
    from: process.env.SMTP_FROM_EMAIL,
    to: 'boulangerieloasismontreux@gmail.com',
    subject: options.title,
    text: options.content,
  });
}
```

### 11. Create Data Cleanup Script
**File**: `server/scripts/cleanup-old-data.ts`

```typescript
import { getDb } from "../db";
import { eq, lt } from "drizzle-orm";
import { reservations, cateringInquiries, chatHistory } from "../drizzle/schema";

export async function cleanupOldData() {
  const db = await getDb();
  if (!db) return;

  const twoYearsAgo = new Date();
  twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2);

  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

  // Видалити резервації старше 2 років
  await db.delete(reservations).where(lt(reservations.createdAt, twoYearsAgo));

  // Видалити запити на трейтер старше 1 року
  await db.delete(cateringInquiries).where(lt(cateringInquiries.createdAt, oneYearAgo));

  // Видалити чат історію старше 1 року
  await db.delete(chatHistory).where(lt(chatHistory.createdAt, oneYearAgo));

  console.log("[Cleanup] Старі дані видалені");
}

// Запустити: cleanupOldData();
```

### 12. Add GDPR Export Email
**Update**: `server/_core/notification.ts`

```typescript
export async function sendGDPRExportEmail(userEmail: string, data: any) {
  // Генерувати JSON з даними
  const jsonData = JSON.stringify(data, null, 2);
  
  // Відправити email з вкладенням
  // Реалізувати
}
```

---

## 🧪 Testing

### 13. Test GDPR Flows
- [ ] Тест запиту на експорт даних
- [ ] Тест запиту на видалення даних
- [ ] Перевірка що дані видаляються
- [ ] Перевірка що email відправляються

### 14. Test Cookie Consent
- [ ] Перевірка видимості банера
- [ ] Перевірка локального сховища
- [ ] Перевірка посилань
- [ ] Перевірка на мобільних пристроях

### 15. Test Forms
- [ ] Резервація без згоди - помилка
- [ ] Трейтер без згоди - помилка
- [ ] З згодою - успіх
- [ ] Посилання на політику - працюють

---

## 📊 Monitoring & Compliance

### 16. Setup Monitoring
- [ ] Моніторинг GDPR запитів
- [ ] Алерти про помилки
- [ ] Tracking compliance
- [ ] Логування всіх операцій

### 17. Regular Audits
- [ ] Щомісячний аудит даних
- [ ] Перевірка виконання FADP
- [ ] Перевірка SSL сертифіката
- [ ] Оновлення документації

### 18. Backup & Recovery
- [ ] Налаштувати регулярні резервні копії
- [ ] Тестування відновлення з резервної копії
- [ ] Політика видалення старих резервних копій (після 2 років)
- [ ] Шифрування резервних копій

---

## 📝 Documentation

### 19. Update README
- [ ] Додати інформацію про GDPR compliance
- [ ] Додати інструкції по налаштуванню
- [ ] Додати інформацію про SMTP

### 20. Keep Records
- [ ] Документація всіх GDPR запитів
- [ ] Документація видалень даних
- [ ] Документація юридичних розглядів
- [ ] Документація про DPO

---

## ✅ Final Checklist

- [ ] Всі вище перелічені пункти виконані
- [ ] HTTPS встановлено
- [ ] Email налаштовано
- [ ] Cleanup скрипт запущений
- [ ] Privacy Policy оновлена
- [ ] Legal Review пройдено
- [ ] Юридична консультація отримана
- [ ] DPO призначений (якщо потрібен)
- [ ] Тести пройдені
- [ ] Готово до запуску ✨

---

## 🚨 Частые Ошибки (Щоб Уникнути Штрафів)

### ❌ НЕ РОБИТИ:

1. **Запускати без HTTPS** - Штраф до 50 000 CHF
   - HTTPS обов'язковий для будь-якого веб-сайту в Швейцарії з 2024

2. **Не відповідати на GDPR запити** - Штраф до 250 000 CHF
   - Мати ендпоінти але не обробляти запити = не дотримання

3. **Не видаляти дані вчасно** - Штраф до 100 000 CHF
   - Зберігання даних дольше ніж потрібно = порушення

4. **Не мати Privacy Policy** - Штраф до 100 000 CHF
   - Без документації = не дотримання

5. **Не отримувати согласие на сайті** - Штраф до 100 000 CHF
   - Обробка без явної согласие = порушення

6. **Неправильне збереження паролів** - Штраф до 250 000 CHF
   - Хешування та сіль обов'язкові

---

## 📞 Контакти для Допомоги

**Швейцарський регулятор**: 
- https://www.edoeb.admin.ch/ (Федеральний рівень)
- https://www.vd.ch/themes/population/protection-des-donnees/ (Кантон Во)

**Юридичні консультанти Швейцарії**:
- Пошук адвоката по GDPR/FADP в Lausanne

---

**ОСТАННІЙ ПЕРЕГЛЯД**: 17.04.2026
**СТАТУС**: ГОТОВО ДО РЕАЛІЗАЦІЇ
**ПРІОРИТЕТ**: КРИТИЧНИЙ - РЕАЛІЗУВАТИ НЕГАЙНО!
