# 🎮 Pokemon Management App

A full-stack CRUD application for managing Pokemon, Trainers, and Types built with Node.js, Express, PostgreSQL, and EJS.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)

## ✨ Features

- **Full CRUD Operations** - Create, Read, Update, and Delete for Pokemon, Types, and Trainers
- **Search & Filter** - Search Pokemon by name or filter by type
- **Dynamic Pokemon Sprites** - Automatic image loading from PokeAPI
- **Admin Protection** - Destructive actions require admin password
- **Responsive Design** - Mobile-friendly UI with Bootstrap 5
- **Type-colored Badges** - Visual type indicators with Pokemon-themed colors
- **Trainer Badge System** - Track gym badges (0-8) for each trainer

## 📸 Screenshots

### Dashboard
The home page displays stats and featured Pokemon at a glance.

### Pokemon List
Browse all Pokemon with search and type filtering capabilities.

### Trainer Profiles
View trainers with their badge count and Pokemon teams.

## 🗄️ Database Schema

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│   types     │       │   pokemon   │       │  trainers   │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id (PK)     │──┐    │ id (PK)     │    ┌──│ id (PK)     │
│ name        │  │    │ name        │    │  │ name        │
│ created_at  │  └───>│ type_id(FK) │    │  │ badge_count │
└─────────────┘       │ trainer_id  │<───┘  │ created_at  │
                      │ pokedex_num │       └─────────────┘
                      │ created_at  │
                      └─────────────┘
```

### Relationships
- **Pokemon → Type**: Many-to-One (each Pokemon has one type)
- **Pokemon → Trainer**: Many-to-One, nullable (Pokemon can be wild)
- **Trainer → Pokemon**: One-to-Many (trainers can have multiple Pokemon)

### Delete Behavior
| Entity | Behavior |
|--------|----------|
| Type | Cannot delete if Pokemon exist (RESTRICT) |
| Trainer | Deleting releases Pokemon to wild (SET NULL) |
| Pokemon | Can be deleted freely |

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/pokemon-management-app.git
   cd pokemon-management-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # App server configuration
   APP_PORT=3000

   # Admin password for destructive actions
   ADMIN_PASSWORD="your_secure_password"

   # Database configuration
   DB_PORT=5432
   DB_HOST="localhost"
   DB_USER="postgres"
   DB_DATABASE="pokemon_management"
   DB_PASSWORD="your_db_password"
   ```

4. **Create the database**
   ```bash
   createdb pokemon_management
   ```

5. **Seed the database**
   ```bash
   node db/populateDb.js
   ```

6. **Start the server**
   ```bash
   npm start
   ```

7. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
pokemon-management-app/
├── app.js                    # Express app entry point
├── package.json
├── .env                      # Environment variables (not in repo)
├── .gitignore
├── db/
│   ├── pool.js              # PostgreSQL connection pool
│   ├── queries.js           # Database query functions
│   └── populateDb.js        # Database seeding script
├── controllers/
│   ├── pokemonController.js # Pokemon route handlers
│   ├── typesController.js   # Types route handlers
│   └── trainersController.js# Trainers route handlers
├── routes/
│   ├── indexRouter.js       # Home page routes
│   ├── pokemonRouter.js     # /pokemon routes
│   ├── typesRouter.js       # /types routes
│   └── trainersRouter.js    # /trainers routes
└── views/
    ├── layout.ejs           # Main layout template
    ├── index.ejs            # Dashboard
    ├── error.ejs            # Error page
    ├── pokemon/             # Pokemon views
    │   ├── index.ejs
    │   ├── show.ejs
    │   ├── create.ejs
    │   ├── edit.ejs
    │   └── delete.ejs
    ├── types/               # Types views
    │   └── ...
    └── trainers/            # Trainers views
        └── ...
```

## 🛣️ API Routes

### Pokemon
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/pokemon` | List all Pokemon |
| GET | `/pokemon/new` | Show create form |
| POST | `/pokemon` | Create Pokemon |
| GET | `/pokemon/:id` | Show Pokemon details |
| GET | `/pokemon/:id/edit` | Show edit form |
| POST | `/pokemon/:id` | Update Pokemon |
| GET | `/pokemon/:id/delete` | Show delete confirmation |
| POST | `/pokemon/:id/delete` | Delete Pokemon |

### Types
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/types` | List all types |
| GET | `/types/:id` | Show type with Pokemon |
| POST | `/types` | Create type |
| POST | `/types/:id` | Update type |
| POST | `/types/:id/delete` | Delete type |

### Trainers
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/trainers` | List all trainers |
| GET | `/trainers/:id` | Show trainer with Pokemon |
| POST | `/trainers` | Create trainer |
| POST | `/trainers/:id` | Update trainer |
| POST | `/trainers/:id/delete` | Delete trainer |

## 🔐 Security

Destructive actions (edit/delete) are protected by an admin password. Users must enter the correct password (set in `.env`) to:
- Edit or delete Types
- Edit or delete Trainers
- Delete Pokemon

## 🛠️ Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL with pg driver
- **View Engine**: EJS (Embedded JavaScript)
- **Styling**: Bootstrap 5, Bootstrap Icons
- **Pokemon Images**: [PokeAPI Sprites](https://github.com/PokeAPI/sprites)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Pokemon sprites provided by [PokeAPI](https://pokeapi.co/)
- Pokemon is a trademark of Nintendo/Game Freak

---

Made with ❤️ and ☕
