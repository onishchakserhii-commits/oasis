# 🚀 Migration & Deployment Guide

## Quick Start Checklist

### Phase 1: Database Setup (Required)
- [ ] Review new schema in `drizzle/schema.ts`
- [ ] Run `pnpm db:push` to create tables
- [ ] Verify tables created: `menu_items`, `ai_interactions`

### Phase 2: Seed Initial Data (Recommended)
- [ ] Create script or admin endpoint to seed menu items
- [ ] Use data from `server/menuSeed.ts`
- [ ] Verify items appear in SmartMenu component

### Phase 3: Frontend Integration (Required)
- [ ] Clear browser cache
- [ ] Test Hero component on Home page
- [ ] Test SmartMenu component rendering
- [ ] Test AI Chatbot (ai.interact endpoint)

### Phase 4: Quality Assurance
- [ ] Test all menu categories filter
- [ ] Test search functionality
- [ ] Test AI recommendations
- [ ] Test responsive design on mobile
- [ ] Verify color palette on both light/dark modes

---

## Deployment Steps

### 1. **Backup Current Database**
```bash
# Export current data (adjust to your MySQL setup)
mysqldump -u user -p database_name > backup_$(date +%Y%m%d).sql
```

### 2. **Apply Schema Changes**
```bash
# Generate migrations
pnpm db:generate

# Apply migrations
pnpm db:migrate
```

### 3. **Seed Menu Items**
Option A - Via API (if you have admin endpoint):
```typescript
import { seedMenuItems } from './server/menuSeed';
// Call during app initialization or admin panel
```

Option B - Via Database Import:
```sql
-- Manually insert items from MENU_ITEMS_SEED array
INSERT INTO menu_items (name, description, price, category, tags, ingredients, popularity, isAvailable)
VALUES ('Croissant Beurre', 'Traditional French...', '3.50', 'pastries', '["organic"]', ...);
```

### 4. **Build & Test**
```bash
# Development testing
pnpm dev

# Production build
pnpm build

# Test build locally
pnpm start
```

### 5. **Deploy to Production**
```bash
# Follow your deployment process
# Verify all endpoints working
# Monitor error logs
```

---

## Testing API Endpoints

### Test Menu Endpoints
```typescript
// Get all menu items
const items = await trpc.menu.getAll.query();
console.log(`Found ${items.length} items`);

// Get items by category
const pastries = await trpc.menu.getByCategory.query({ category: 'pastries' });
console.log(`Pastries: ${pastries.map(p => p.name).join(', ')}`);
```

### Test AI Sommelier
```typescript
// Send a message
const response = await trpc.ai.interact.mutate({
  userMessage: "I want something vegan for lunch",
  sessionId: "test-session-123",
  preferences: ["vegan", "lunch"]
});

console.log("AI Response:", response.response);
console.log("Recommended items:", response.recommendedMenuItemIds);
```

### Test Chat History
```typescript
// Retrieve session history
const history = await trpc.ai.getSessionHistory.query({
  sessionId: "test-session-123"
});

console.log(`Session has ${history.length} interactions`);
```

---

## Rollback Plan

### If Issues Occur:

1. **Revert Database (Keep Data)**
   ```bash
   # Keep the new tables, just revert schema changes if any
   # No breaking changes in new tables
   ```

2. **Revert Frontend (Just CSS/Components)**
   ```bash
   # The new components are additive
   # Can disable Hero/SmartMenu without affecting other pages
   ```

3. **Full Rollback (If Needed)**
   ```bash
   # Restore from backup
   mysql -u user -p database_name < backup_YYYYMMDD.sql
   
   # Revert code to previous commit
   git revert <commit-hash>
   
   # Redeploy
   pnpm build && pnpm start
   ```

---

## Performance Optimization

### Menu Items Caching
```typescript
// Consider caching menu items (they change infrequently)
const MENU_CACHE_TIME = 1000 * 60 * 60; // 1 hour

// In your component:
const { data: items } = trpc.menu.getAll.useQuery(undefined, {
  staleTime: MENU_CACHE_TIME,
  cacheTime: MENU_CACHE_TIME * 2
});
```

### Database Indexes
```sql
-- Add indexes for better performance
CREATE INDEX idx_menu_category ON menu_items(category);
CREATE INDEX idx_menu_popularity ON menu_items(popularity DESC);
CREATE INDEX idx_ai_session ON ai_interactions(sessionId);
```

### Image Optimization
When adding images to menu items:
- Use WebP format with JPEG fallback
- Implement lazy loading
- Resize images to appropriate dimensions

---

## Monitoring & Analytics

### Track AI Recommendations
```typescript
// Monitor recommendation effectiveness
SELECT 
  recommendedMenuItemIds,
  COUNT(*) as recommendations_made,
  AVG(feedbackRating) as avg_rating
FROM ai_interactions
WHERE recommendedMenuItemIds IS NOT NULL
GROUP BY recommendedMenuItemIds;
```

### Popular Searches
```typescript
// See what customers search for
SELECT 
  userMessage,
  COUNT(*) as frequency
FROM ai_interactions
GROUP BY userMessage
ORDER BY frequency DESC
LIMIT 20;
```

### Menu Item Performance
```typescript
// Track which items get recommended most
SELECT 
  JSON_EXTRACT(recommendedMenuItemIds, '$[0]') as item_id,
  COUNT(*) as recommendation_count
FROM ai_interactions
GROUP BY item_id
ORDER BY recommendation_count DESC;
```

---

## Common Issues & Solutions

### Issue: Menu items not appearing
**Solution:** 
- Verify items inserted into database
- Check `isAvailable = 1`
- Clear browser cache
- Restart dev server

### Issue: AI not recommending items
**Solution:**
- Verify `recommendedMenuItemIds` is JSON stringified
- Check session ID is being passed
- Verify menu items exist in database
- Review AI router logic

### Issue: Colors look wrong
**Solution:**
- Check OKLCH values are correct
- Clear browser cache
- Check dark mode class is applied
- Verify CSS is compiled

### Issue: Chatbot not loading
**Solution:**
- Verify `trpc.ai.interact` endpoint exists
- Check browser console for errors
- Verify sessionId is generated
- Check network tab in dev tools

---

## Admin Tasks

### Add New Menu Item
```typescript
await trpc.menu.create.mutate({
  name: "New Croissant Vanilla",
  description: "Fresh croissant with vanilla cream",
  price: "4.50",
  category: "pastries",
  tags: ["organic", "vegetarian"],
  ingredients: ["flour", "butter", "vanilla"],
  popularity: 0,
});
```

### Update Menu Item (Manual SQL)
```sql
UPDATE menu_items 
SET popularity = 75
WHERE name = 'Croissant Beurre';

UPDATE menu_items
SET isAvailable = 0
WHERE category = 'lunch' AND name = 'Out of stock item';
```

### Archive AI Interactions (Monthly)
```sql
-- Keep only recent interactions (GDPR compliant)
DELETE FROM ai_interactions 
WHERE createdAt < DATE_SUB(NOW(), INTERVAL 6 MONTH);
```

---

## Maintenance Checklist

### Weekly
- [ ] Check menu item availability
- [ ] Review AI conversation samples
- [ ] Monitor error logs

### Monthly
- [ ] Update menu items (seasonal changes)
- [ ] Archive old AI interactions (data retention policy)
- [ ] Review analytics

### Quarterly
- [ ] Update color palette if needed
- [ ] Review customer feedback
- [ ] Plan new features

---

## Environment Variables

No new environment variables required. Existing setup supports:
- `DATABASE_URL` - For menu/AI tables
- `TRPC_*` - For API communication

---

## Documentation Files

- `IMPLEMENTATION_GUIDE.md` - Complete feature guide
- `MIGRATION_GUIDE.md` - This file
- `COMPLIANCE_REPORT.md` - Swiss compliance (existing)
- Component files have inline JSDoc comments

---

## Support & Questions

1. **API Issues**: Check tRPC DevTools browser extension
2. **Database Issues**: Verify MySQL connection and migrations
3. **Component Issues**: Check React DevTools for prop validation
4. **Styling Issues**: Verify CSS variables in index.css
5. **Performance Issues**: Check database indexes and query times

---

**Last Updated:** April 17, 2026  
**Version:** 1.0  
**Status:** Ready for deployment

