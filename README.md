# PS-19 Compliance Visualizer

**Account-Number & IFSC Masking for Privacy** — Hackathon submission for Java Development Hackathon.

## What You Submit

### 1. Java Core Solution (`com.compliance.masking`)

```
backend/src/main/java/com/compliance/masking/
├── MaskingStrategy.java      # Interface
├── AbstractMasker.java       # Abstraction
├── AccountNumberMasker.java  # Polymorphism — backward loop, tail-4 reveal
└── IfscMasker.java           # Polymorphism — forward loop, prefix-4 reveal
```

### 2. Frontend Demo (Newsprint Editorial UI)

```
frontend/src/
├── App.tsx           # Interactive compliance console
├── maskingEngine.ts  # TypeScript replica of Java logic
├── javaSource.ts     # Java source displayed to judges
└── index.css         # Newsprint design system
```

## Masking Examples

| Input | Type | Output |
|-------|------|--------|
| `1234-5678-9012` | account | `XXXX-XXXX-9012` |
| `1234 5678 5678` | account | `XXXX XXXX 5678` |
| `SBIN0004321` | ifsc | `SBINXXXXXXX` |

## Local Development

### Frontend (static demo)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`

### Java tests

```bash
cd backend
./mvnw test
```

## Deploy to Vercel (60 seconds)

1. Push the `frontend/` folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project**.
3. Import your repository.
4. Set **Root Directory** to `frontend`.
5. Click **Deploy**.

Vercel will give you a live URL to paste into your hackathon submission.

## Design System

Newsprint Editorial — Playfair Display headlines, Lora body, JetBrains Mono data. `#F9F9F7` paper background, `#111111` ink borders, 0px border-radius, hard-offset hover shadows.
