// imports Express library
import express from 'express';
import fetch from 'node-fetch';
// npm-solarsystem uses 'require', so we need to convert it to use 'import'
// const planets = require('npm-solarsystem');
const planets = (await import('npm-solarsystem')).default;
// variable 'app' to access the methods
const app = express();
// using EJS as our current templating language
app.set("view engine", "ejs");
// specify folder for static files (images, css, etc.)
app.use(express.static("public"));
// root route
app.get('/', async(req, res) => {
	let apiKey = "7756a1e81f817c186cf57294e1c19b37b49c54b8f34e7c499ee0ce5cd86cd16e";
	let url = `https://api.unsplash.com/photos/random/?client_id=${apiKey}&featured=true&query=solar-system`;
	let response = await fetch(url);
	let data = await response.json();
	let randomImage = data.urls.full;
	res.render("index",{"image":randomImage})
});
// // route. name of the route res.render('') does not have to be the same as app.get('')
// app.get('/earth', (req, res) => {
// 	let planetEarth = planets.getEarth();
// 	console.log(planetEarth);
// 	// however, name below must be same as view
// 	// "propertyName" can be omitted to indicate that the property name
// 	// will be the same as variable
// 	// res.render('earth', {"propertyName":planetEarth});
// 	res.render('earth', {planetEarth});
// });
// app.get('/mars', (req, res) => {
// 	let planetMars = planets.getMars();
// 	console.log(planetMars);
// 	res.render('mars', {planetMars});
// });
app.get('/planet', (req, res) => {
	let planetName = req.query.planetName;
	let planetInfo = planets[`get${planetName}`]();
	res.render('planet', { planetInfo, planetName });
});
app.get('/nasa/', async(req, res) => {
	let url = 'https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=2026-03-21';
	let response = await fetch(url);
	let data = await response.json();
	let nasaImg = data.hdurl;
	let nasaExplanation = data.explanation;
	res.render('nasa', {nasaImg, nasaExplanation});
})

// start server using port 3000
app.listen(3000, () => {
	console.log('server started');
});
