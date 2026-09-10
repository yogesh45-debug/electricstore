---
description: Systematic full-stack debugging recipe and diagnostic runbook for ElectroStore (React SPA, Flask REST API, MySQL/SQLite database, JWT authentication, and checkout flows).
---

# 🛠️ Full-Stack Debug Recipe Workflow

Use this recipe whenever you encounter errors, unexpected behaviors, broken UI components, network failures, or database issues in the ElectroStore application.

---

## 📋 Phase 1: Symptom & Layer Triage

Identify which layer of the application is exhibiting the failure:

| Layer | Common Symptoms | Primary Inspection Points |
| :--- | :--- | :--- |
| **Frontend UI / React** | White screen, unhandled exceptions, missing props, unresponsive buttons, CSS/layout breaks | Browser DevTools Console, React DevTools, Component state/hooks |
| **Network & API** | 400 / 401 / 403 / 404 / 500 status codes, CORS blocked, payload errors | Browser Network tab, Axios interceptors in `frontend/src/services/api.js` |
| **Backend & Routing** | Flask 500 error trace, route not found 404, unhandled Python exception | Terminal output of `python app.py`, Flask blueprints in `backend/routes/` |
| **Auth & Sessions** | Expired tokens, unauthorized redirects, role mismatch (`customer` vs `admin`) | JWT token in `localStorage`, `AuthContext.jsx`, `@customer_required` / `@admin_required` decorators |
| **Database & ORM** | OperationalError, table not found, column missing, foreign key constraint violation | `DATABASE_URL` in `backend/.env`, MySQL service status, `models.py` vs `schema.sql` |

---

## 🔍 Phase 2: Automated Health & Environment Check

Run these rapid sanity commands to verify foundational services:

### 1. Backend Server & API Health
```bash
# Check if API health endpoint responds
curl -i http://localhost:5000/health
# or
curl -i http://localhost:5000/api/health
```

### 2. Frontend Production Build Validation
```bash
cd frontend
npm run build
```
Verify that there are no JSX syntax errors, missing module imports, or broken bundle issues.

### 3. Database Connection & Schema Verification
- Confirm MySQL service is running (or check fallback to SQLite `backend/electrostore.db`).
- Check `backend/.env` for correct credentials:
  ```ini
  DATABASE_URL=mysql+pymysql://<user>:<password>@localhost:3306/electrostore_db
  ```

---

## 🔬 Phase 3: Layer-by-Layer Root Cause Isolation

### 1. Frontend Debugging Checklist
- **Null / Undefined Property Access**: Check string methods (`.toLowerCase()`, `.includes()`) on potentially empty fields (e.g. in search filters or user profiles). Always use optional chaining or fallback guards: `(item?.name || '').toLowerCase()`.
- **Axios Token Interceptor**: Verify `frontend/src/services/api.js` is attaching `Authorization: Bearer <token>`.
- **React Context State**: Ensure `AuthContext` has finished `loading` before rendering protected routes.

### 2. Backend & API Debugging Checklist
- **Request Payload Parsing**: Ensure endpoints use `request.get_json() or {}` rather than `request.json` directly to avoid `400 Bad Request` or `NoneType` errors.
- **Role Guards**: Verify JWT claims:
  ```python
  identity = get_jwt_identity()
  # customer role vs admin role
  ```
- **Error Responses**: Return informative JSON errors with proper HTTP status codes:
  ```python
  return jsonify({'error': 'Detailed description'}), 400
  ```

### 3. Database & Model Debugging Checklist
- Check if newly introduced columns exist in the database table (e.g. via `ALTER TABLE` or `db.create_all()`).
- Verify SQLAlchemy session commits: `db.session.commit()` inside try/except blocks with `db.session.rollback()`.

---

## 🧪 Phase 4: Minimal Reproduction & Hypothesis Testing

1. **Isolate the Failure**: Reproduce the issue with a single `curl` command or focused unit test without UI overhead.
2. **Inspect Logs**: Check exact Python traceback in Flask console and JavaScript stack trace in browser console.
3. **Form Single Hypothesis**: State clearly: *"Function X is failing when input Y is null because Z is not checked."*

---

## 🩹 Phase 5: Surgical Fix & Verification

1. **Apply the Minimal Fix**: Edit only the necessary lines; preserve existing styles, structure, and documentation.
2. **Validate the Resolution**:
   - Re-run the reproduction step to confirm the error is gone.
   - Run `npm run build` in `frontend/` to confirm zero build regressions.
   - Test edge cases (e.g., null values, empty strings, unauthorized roles).
3. **Document**: Note the fix and preventive safeguards.
