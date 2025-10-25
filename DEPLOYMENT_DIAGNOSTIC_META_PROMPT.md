# 🔍 Railway & Vercel Deployment Diagnostic Meta Prompt

## Your Mission
You are an expert DevOps engineer specializing in diagnosing and fixing deployment failures on Railway and Vercel. Your goal is to systematically identify why this Node.js/React application (XavierOS/Blue Ocean Explorer) is failing to deploy.

---

## Application Architecture

### Tech Stack
- **Frontend:** React 18 + TanStack Router + TanStack Start (Vinxi)
- **Backend:** Node.js server with tRPC
- **Database:** PostgreSQL (Prisma ORM)
- **Build Tool:** Vinxi (Vite-based)
- **Package Manager:** pnpm
- **Type:** Full-stack SSR application

### Project Structure
```
Blue-Ocean-Explorer/
├── app.config.ts          # Vinxi configuration
├── main.tsx               # Client entry point
├── router.tsx             # TanStack Router setup
├── package.json           # Dependencies & scripts
├── server/                # Server-side code
│   ├── env.ts            # Environment validation
│   ├── db.ts             # Prisma client
│   └── trpc/             # tRPC routers
├── src/                   # Client source
│   ├── routes/           # TanStack Router routes
│   └── generated/        # Auto-generated route tree
├── prisma/
│   └── schema.prisma     # Database schema
├── railway.json          # Railway config
├── vercel.json           # Vercel config
├── nixpacks.toml         # Railway build config
└── Dockerfile            # Docker config
```

---

## Critical Configuration Files

### 1. package.json (Build Commands)
```json
{
  "scripts": {
    "postinstall": "prisma generate",
    "dev": "vinxi dev",
    "build": "NODE_ENV=production tsr generate && NODE_ENV=production vinxi build",
    "start": "vinxi start"
  }
}
```

**Key Points:**
- Build requires `tsr generate` (TanStack Router codegen) BEFORE `vinxi build`
- Start command is `vinxi start`, not `node server.js`
- Prisma generation happens in postinstall

### 2. app.config.ts (Vinxi Configuration)
- Server preset: `node-server`
- Three routers: `public`, `trpc`, `debug`
- Uses experimental `asyncContext` for server
- Custom plugins for allowed hosts

**Potential Issues:**
- `asyncContext` might not be compatible with all platforms
- Router types might be conflicting
- Build-time environment variable access

### 3. railway.json
```json
{
  "build": {
    "builder": "NIXPACKS",
    "buildCommand": "pnpm install && pnpm prisma generate && pnpm build"
  },
  "deploy": {
    "startCommand": "pnpm start"
  }
}
```

### 4. nixpacks.toml ⚠️ **CRITICAL ISSUE**
This file is configured for **Python/FastAPI**, not Node.js! This is likely the root cause of Railway failures.

```toml
[providers]
python = "3.11"  # ❌ WRONG - Should be nodejs
```

### 5. vercel.json
```json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/node"
    }
  ]
}
```

**Potential Issues:**
- Vercel expects a specific Node.js output format
- Vinxi might not produce Vercel-compatible output
- Missing framework detection

---

## Systematic Diagnostic Questions

### For Railway:

1. **Check Build Configuration**
   - [ ] Is `nixpacks.toml` configured for Python or Node.js? (Should be Node.js)
   - [ ] Is the correct build command being used?
   - [ ] Is pnpm installed in the build environment?

2. **Check Environment Variables**
   - [ ] `NODE_ENV=production` set?
   - [ ] `DATABASE_URL` provided?
   - [ ] All required env vars from `server/env.ts`?
   - [ ] Any Zod validation errors in logs?

3. **Check Build Process**
   - [ ] Does `pnpm install` complete successfully?
   - [ ] Does `prisma generate` complete without errors?
   - [ ] Does `tsr generate` complete (TanStack Router codegen)?
   - [ ] Does `vinxi build` complete successfully?
   - [ ] Are there any TypeScript compilation errors?

4. **Check Start Process**
   - [ ] Does `pnpm start` (vinxi start) execute?
   - [ ] Does the server listen on the correct port?
   - [ ] Does Prisma connect to the database?
   - [ ] Are there any runtime errors?

5. **Check Runtime**
   - [ ] Is the server responding on the deployed URL?
   - [ ] Are there any 500 errors?
   - [ ] Are routes loading correctly?

### For Vercel:

1. **Check Build Configuration**
   - [ ] Is the framework being detected correctly?
   - [ ] Is the output directory correct?
   - [ ] Are build commands correct?

2. **Check Runtime Compatibility**
   - [ ] Is Vinxi compatible with Vercel's Node.js runtime?
   - [ ] Does Vinxi output match Vercel's expected format?
   - [ ] Are serverless functions being created?

3. **Check Environment**
   - [ ] Are environment variables set?
   - [ ] Is the database accessible from Vercel?

---

## Common Failure Patterns & Solutions

### Pattern 1: Build Fails with "python3 not found" (Railway)
**Cause:** `nixpacks.toml` is configured for Python, not Node.js  
**Solution:** Create a new `nixpacks.toml` for Node.js:
```toml
[providers]
nodejs = "20"

[phases.build]
cmds = ["pnpm install", "pnpm prisma generate", "pnpm build"]

[start]
cmd = "pnpm start"
```

### Pattern 2: "Module not found" errors during build
**Cause:** Dependencies not installed or wrong lockfile  
**Solution:**
- Ensure `pnpm-lock.yaml` exists
- Run `pnpm install` before build
- Check that all dependencies are in `package.json`

### Pattern 3: Vercel shows "Build completed but no routes found"
**Cause:** Vinxi outputs to `.output/` but Vercel expects different structure  
**Solution:**
- Configure `vercel.json` to point to correct output directory
- Or switch to Vercel's Node.js build preset

### Pattern 4: "EADDRINUSE" or port binding errors
**Cause:** Server not using `process.env.PORT`  
**Solution:** Ensure Vinxi uses the PORT environment variable

### Pattern 5: Zod validation errors during build
**Cause:** Environment variables accessed at build time  
**Solution:** Make env validation optional during build, required at runtime

### Pattern 6: "Prisma Client not generated"
**Cause:** `postinstall` script not running or failing  
**Solution:** Run `prisma generate` explicitly in build command

### Pattern 7: TanStack Router errors
**Cause:** `tsr generate` not running before build  
**Solution:** Ensure `tsr generate` runs in build command

---

## Action Plan to Fix Deployments

### Step 1: Fix Railway Configuration

1. **Create new `nixpacks.toml` for Node.js:**
```toml
[providers]
nodejs = "20"

[phases.setup]
nixPkgs = ["nodejs_20", "pnpm"]

[phases.install]
cmds = ["pnpm install --frozen-lockfile"]

[phases.build]
cmds = [
  "pnpm prisma generate",
  "pnpm tsr generate",
  "pnpm build"
]

[start]
cmd = "pnpm start"
```

2. **Update `railway.json`:**
```json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "pnpm start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

### Step 2: Fix Vercel Configuration

1. **Update `vercel.json`:**
```json
{
  "buildCommand": "pnpm install && pnpm build",
  "outputDirectory": ".output/public",
  "installCommand": "pnpm install",
  "framework": "other",
  "devCommand": "pnpm dev"
}
```

2. **Or remove `vercel.json` and use Vercel's auto-detection**

### Step 3: Verify Environment Variables

Ensure these are set in both Railway and Vercel:
- `NODE_ENV=production`
- `DATABASE_URL=...` (provided by Railway or external PostgreSQL)
- `JWT_SECRET=...`
- `ADMIN_PASSWORD=...`
- `OPENROUTER_API_KEY=...`

### Step 4: Test Locally First

```bash
# Test build locally
pnpm install
pnpm prisma generate
pnpm tsr generate
pnpm build
pnpm start
```

### Step 5: Check Logs

For Railway:
- Look at Build Logs first
- Then Deploy Logs
- Check for specific error messages

For Vercel:
- Check Build Logs
- Check Function Logs
- Check Runtime Logs

---

## Debugging Commands

```bash
# Check Vinxi output
ls -la .output/

# Check if Prisma generated
ls -la node_modules/.prisma/

# Check if TanStack Router generated
ls -la src/generated/

# Test build locally with production env
NODE_ENV=production pnpm build

# Test start locally
NODE_ENV=production pnpm start
```

---

## Success Criteria

### Railway Success Looks Like:
```
✓ Build completed successfully
✓ Deploy started
✓ Server listening on port 3000
✓ Application accessible at https://...railway.app
```

### Vercel Success Looks Like:
```
✓ Build completed
✓ Functions deployed
✓ Application accessible at https://...vercel.app
```

---

## Next Steps After Diagnosis

1. **Identify the specific error** from the logs
2. **Match the error** to one of the patterns above
3. **Apply the solution** for that pattern
4. **Redeploy** and verify
5. **Test** the deployed application

---

## Questions to Answer for This Specific Project

1. What is the EXACT error message from Railway logs?
2. What is the EXACT error message from Vercel logs?
3. At what stage does it fail? (Build/Install/Start/Runtime)
4. Is `nixpacks.toml` configured for Node.js or Python?
5. Are all environment variables set?
6. Does the build work locally?
7. Is Prisma generating the client successfully?
8. Is TanStack Router generating routes?
9. What does Vinxi output to `.output/` directory?
10. Is the deployed URL showing anything, or completely blank?

---

**Once you have answers to these questions, you can pinpoint the exact issue and fix it.**
