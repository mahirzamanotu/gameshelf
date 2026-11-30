# 🎮 GameShelf

GameShelf is a web app for tracking my video game collection, both physical and digital, across consoles like Nintendo Switch 2, Nintendo Switch, PS5, PS4, Xbox Series X|S and Xbox One.

🔗 **Live site:** https://gameshelf-f155.onrender.com
📁 **GitHub repo:** https://github.com/mahirzamanotu/gameshelf

---

## Features
- **Splash home page** with links to the collection and the Add Game form
- **Shared header and footer** on every page
- **Public collection page** that lists every game in a table
- **Full CRUD:**
  - **Create:** add a new game
  - **Read:** view all games
  - **Update:** edit a game's details
  - **Delete:** remove a game, with a **delete confirmation page** first
- **Physical or Digital** format option (digital games automatically get "N/A (Digital)" as their condition)
- Each game stores its title, platform, format, condition, status and price paid

---

## Built With
- **Node.js**: runs the server
- **Express.js**: web framework
- **MongoDB Atlas + Mongoose**: cloud database
- **EJS**: page templates
- **Bootstrap 5 / Bootswatch**: page layout and styling
- **dotenv**: keeps my database password out of the code
- **method-override**: lets forms send update and delete requests
- **Render**: hosts the live site

---

## Styling / CSS Credit
- Third-party stylesheet: **Bootswatch "Darkly" theme** (Bootstrap 5)
  Source: https://bootswatch.com/darkly/
- **My own custom CSS** is in `public/css/style.css`. I wrote it myself to add the purple gaming color scheme, gradient navbar, hero banner, platform badges, hover effects on the cards, and dark form and table styles.

## AI Assistance Credit
- **Claude**: Used for approximately 10% of the project, assisting with CSS styling in `public/css/style.css` and parts of the main server file `app.js`.
- The remaining development, implementation, and project work were completed by me.

---

## Project Structure
```
GameShelf/
├── config/db.js                  # Connects to MongoDB using the .env value
├── controllers/gameController.js # Logic for all CRUD actions
├── models/Game.js                # Shape of a game in the database
├── routes/games.js               # URLs for each CRUD action
├── views/
│   ├── index.ejs                 # Splash / home page
│   ├── partials/                 # Shared header, footer, and game form
│   └── games/                    # List, add, edit, delete pages
├── public/css/style.css          # My custom CSS
├── app.js                        # Main server file
├── .env                          # Secret database string (NOT uploaded)
└── .gitignore                    # Keeps .env and node_modules off GitHub
```

---

## Security
My MongoDB username and password are stored in a `.env` file, which is listed in `.gitignore`, so they are never uploaded to GitHub. On Render, the connection string is added as a private environment variable instead.

---

## How to Run It on Your Computer
1. Download or clone this repo.
2. Install the packages with `npm install`.
3. Create a `.env` file in the main folder with:
   ```
   MONGO_URI=your-mongodb-connection-string
   PORT=3000
   ```
4. Start the app with `npm start`.
5. Open http://localhost:3000.

---

## Author
**Mahir Zaman**, 2026