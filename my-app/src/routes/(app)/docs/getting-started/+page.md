<script>
  import DocPage from '$lib/components/docs/DocPage.svelte';
</script>

<DocPage title="Getting Started" description="Quick start guide to get up and running">

# Getting Started

This guide will walk you through the process of setting up and running the project for the first time.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **Git** for version control
- **Docker** (optional, for containerized deployments)

## Installation

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-org/your-project.git
cd your-project
```

### Step 2: Install Dependencies
```bash
npm install
```

Or if you prefer yarn:
```bash
yarn install
```

### Step 3: Configure Environment

Create a `.env` file in the project root:
```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
API_KEY=your_api_key_here
NODE_ENV=development
```

### Step 4: Run Database Migrations
```bash
npm run migrate
```

### Step 5: Start the Development Server
```bash
npm run dev
```

The application should now be running at `http://localhost:3000`.

## Verification

To verify your installation, open your browser and navigate to:
```
http://localhost:3000/health
```

You should see a response indicating the server is running correctly.

## Next Steps

Now that you have the project running:

1. Explore the [Architecture documentation](/docs/architecture)
2. Review the [API Reference](/docs/api/overview)
3. Join the internal Slack channel for support

## Common Issues

### Port Already in Use

If port 3000 is already in use, you can specify a different port:
```bash
PORT=3001 npm run dev
```

### Database Connection Errors

Ensure your database is running and the connection string in `.env` is correct.
```bash
# Check database status
docker ps | grep postgres
```

---

**Congratulations!** You're now ready to start developing with our platform.

</DocPage>