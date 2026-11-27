// About page (the content is rendered by the Angular app-about component)
const about = function(req, res){
  res.render('about', { title: 'About | Stats Analyzr' });
};

// Data page (the content is rendered by the Angular app-data component)
const data = function(req, res){
  res.render('data', { title: 'Data | Stats Analyzr' });
};

module.exports = {
  about,
  data
};
