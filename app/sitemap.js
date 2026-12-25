export default function sitemap() {
  return ['', '/construction', '/services', '/projects', '/about', '/contact'].map(path => ({url:'https://www.moartform.com'+(path || '/'),priority:path ? 0.8 : 1}));
}
