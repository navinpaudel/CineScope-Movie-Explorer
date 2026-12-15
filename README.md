# 🎬 CineScope – Movie Explorer

CineScope is a responsive movie and TV series discovery application built with HTML, CSS, and JavaScript. It uses the OMDb API to fetch movie information and lets users search, sort, browse, and explore detailed movie information.

## ✨ Features

- 🔍 **Search Movies:** Search for movies and TV series by title.
- 🎞️ **Movie Details:** View posters, release year, genre, director, actors, IMDb rating, and plot.
- ↕️ **Sorting:** Sort results alphabetically (A–Z, Z–A) or by release year.
- 📄 **Pagination:** Navigate through multiple pages of search results.
- 🖼️ **Fallback Posters:** Display a default poster when an image is unavailable.
- 📱 **Responsive Design:** Works on desktop, tablet, and mobile devices.
- 🌙 **Dark Theme:** Enjoy a modern cinematic interface.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- OMDb API
- Font Awesome

### Configure the OMDb API

Get your API key from [OMDb API](https://www.omdbapi.com/apikey.aspx).

Add your API key to `index.js`:

```javascript
const API_KEY = "YOUR_OMDB_API_KEY";
```

###  Run the application

Open `index.html` in your browser or use the VS Code Live Server extension.

## 🌐 API Reference

CineScope uses the [OMDb API](https://www.omdbapi.com/) to retrieve movie and television information.

Example search request:

```text
https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=Batman&page=1
```

## 🚀 Future Improvements

- Add movie watchlists and favorites.
- Add filtering by genre and release year.
- Add a trending movies section.
- Implement user authentication.
- Improve movie recommendations.
- Add a movie trailer integration.

## 👨‍💻 Author

**Navin Paudel**

GitHub: [YOUR_GITHUB_USERNAME](https://github.com/navinpaudel)

---

*Built with ❤️ using HTML, CSS, JavaScript, and the OMDb API.*
