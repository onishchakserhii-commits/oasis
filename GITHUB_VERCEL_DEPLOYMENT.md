# 📋 GitHub Push & Vercel Deployment Instructions

## Step 1: Push to GitHub (SSH)

```bash
# Замініть YOUR_USERNAME і YOUR_REPO_NAME на ваші дані
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git

# Переведіть на main гілку
git branch -M main

# Запустіть push
git push -u origin main
```

**Приклад:**
```bash
git remote add origin git@github.com:serhii-dev/boulangerie-oasis-web.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Via GitHub UI (Recommended)
1. Відкрийте https://vercel.com/new
2. Вибіріть "Import Git Repository"
3. Авторизуйтеся через GitHub
4. Вибіріть репозиторій `boulangerie-oasis-web`
5. Налаштуйте env змінні:
   ```
   DATABASE_URL=your_mysql_url
   MANUS_CLIENT_ID=your_client_id
   MANUS_CLIENT_SECRET=your_client_secret
   MANUS_API_ENDPOINT=your_endpoint
   NODE_ENV=production
   ```
6. Натисніть "Deploy"

### Option B: Via Vercel CLI
```bash
# Установка Vercel CLI (якщо потрібна)
npm install -g vercel

# або через pnpm
pnpm add -g vercel

# Розгортання
vercel --prod
```

## Step 3: Auto-Deployment Setup

Після першого розгортання через GitHub, усі push'и на `main` гілку автоматично запускатимуть новий deploy.

---

## ✅ What's Ready for Deployment

### Git Repository
- ✅ All files committed
- ✅ vercel.json configured
- ✅ .vercelignore configured
- ✅ Environment variables defined

### Vercel Configuration
- ✅ Build command: `pnpm build`
- ✅ Dev command: `pnpm dev`
- ✅ Install command: `pnpm install --frozen-lockfile`
- ✅ Output directory: `./dist`
- ✅ Security headers configured

### Pre-Deployment Checklist
- [ ] Create GitHub repository
- [ ] Push code to GitHub
- [ ] Set up environment variables in Vercel
- [ ] Connect GitHub to Vercel
- [ ] First deployment
- [ ] Test deployed site

---

## 🔐 Environment Variables Needed

Для успішного розгортання налаштуйте ці змінні в Vercel проекті:

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | MySQL connection string | ✅ Yes |
| `MANUS_CLIENT_ID` | OAuth Client ID | ✅ Yes |
| `MANUS_CLIENT_SECRET` | OAuth Client Secret | ✅ Yes |
| `MANUS_API_ENDPOINT` | API endpoint | ✅ Yes |
| `NODE_ENV` | Should be 'production' | ✅ Yes |

### Example DATABASE_URL:
```
mysql://user:password@host:3306/database_name
```

---

## 🚀 After First Deployment

1. Visit your Vercel URL
2. Test all features:
   - Hero section displays correctly
   - SmartMenu shows items
   - AI Chatbot responds
   - Colors look good
   
3. Monitor deployment logs at https://vercel.com

---

## Troubleshooting

### Build fails?
```bash
# Check locally first
pnpm build

# Review build output in Vercel dashboard
```

### Database connection error?
- Verify `DATABASE_URL` is correct
- Check MySQL server is accessible
- Test connection locally: `pnpm db:push`

### Port issues?
Vercel automatically handles ports - no changes needed

---

## Next Steps

1. Create GitHub repository
2. Follow Step 1 above to push code
3. Connect to Vercel via GitHub
4. Set environment variables
5. Deploy and test!

**Questions?** Check Vercel docs: https://vercel.com/docs
