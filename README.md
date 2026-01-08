# GraphQL Todo & Users App

A full-stack GraphQL application built with **Apollo Server**, **Express**, **React**, and **TypeScript**. The application fetches todos and user data from the JSONPlaceholder API and exposes it through a GraphQL API, with a modern React frontend to consume the data.

## Tech Stack

### Backend
- **Node.js** with **Express 5**
- **Apollo Server** 5 - GraphQL server
- **TypeScript** 5.6
- **Axios** - HTTP client for external API calls
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** 19 with **TypeScript**
- **Vite** 7 - Fast build tool
- **Apollo Client** 4 - GraphQL client library
- **ESLint** 9 - Code linting
- **RxJS** - Reactive programming library

## Project Structure

```
.
├── client/
│   └── frontend/                 # React frontend application
│       ├── src/
│       │   ├── App.tsx          # Main React component
│       │   ├── main.tsx         # Entry point
│       │   └── index.css        # Global styles
│       ├── package.json
│       ├── tsconfig.json
│       ├── vite.config.ts
│       └── eslint.config.js
├── server/                        # Express GraphQL backend
│       ├── src/
│       │   └── index.tsx        # Apollo Server setup
│       ├── package.json
│       └── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd GraphQL
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client/frontend
   npm install
   ```

## Running the Application

### Start the Server

Navigate to the `server` directory:
```bash
cd server
```

**Development mode:**
```bash
npm run dev
```

**Production build:**
```bash
npm run build
npm start
```

The GraphQL server will be available at `http://localhost:4000` (or your configured port).

### Start the Frontend

Navigate to the `client/frontend` directory:
```bash
cd client/frontend
```

**Development mode:**
```bash
npm run dev
```

**Production build:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```

The frontend will be available at `http://localhost:5173` (Vite default).

## GraphQL Schema

### Types

```graphql
type Users {
  id: ID!
  name: String!
  username: String!
  email: String!
  phone: String!
}

type Todo {
  id: ID!
  title: String!
  completed: Boolean
  user: Users!
  userId: ID!
}
```

### Queries

```graphql
query {
  getTodos: [Todo]        # Get all todos
  getAllUser: [Users]     # Get all users
  getUser(id: ID!): Users # Get a specific user by ID
}
```

### Example Query

```graphql
query GetTodos {
  getTodos {
    title
    completed
    user {
      name
    }
  }
}
```

## API Features

- **Async Resolvers**: Uses Axios to fetch data from JSONPlaceholder API
- **Nested Fields**: Todos automatically resolve their associated user data
- **Error Handling**: Proper error messages for missing users or failed API calls
- **CORS Support**: Configured for cross-origin requests

## Available Scripts

### Server
| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run the compiled server |

### Frontend
| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Vite |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## Development

### Linting

Check code quality in the frontend:
```bash
cd client/frontend
npm run lint
```

### TypeScript

Both backend and frontend use TypeScript with strict type checking enabled. Configuration files:
- Server: `server/tsconfig.json`
- Frontend: `client/frontend/tsconfig.json`

## Data Source

This application fetches data from the free **[JSONPlaceholder](https://jsonplaceholder.typicode.com/)** API:
- `https://jsonplaceholder.typicode.com/todos` - Todo data
- `https://jsonplaceholder.typicode.com/users` - User data

## License

ISC

## Author

Your Name

---

**Note**: This is a take-home assessment project. Feel free to modify and extend the functionality as needed.
