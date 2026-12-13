// CloudFront Function (viewer-request) on the antony.jp distribution (E1M0WS355XXV2G),
// attached to the "/japanese" and "/japanese/*" behaviors. It maps
// https://antony.jp/japanese/... onto this repo's GitHub Pages project site
// (origin antony138.github.io, path prefix /mainichi-sanku). Same arrangement as
// antony.jp/news (daily-brief repo, infra/cf-news-rewrite.js).
function handler(event) {
	var request = event.request;
	var uri = request.uri;

	// A folder address without the trailing slash (/japanese) gets the slash added here,
	// on antony.jp: the page's relative paths (data/, audio/, sw.js, manifest) only resolve
	// with the slash, and GitHub Pages would otherwise answer with a 301 to its own
	// antony138.github.io address. A last segment without a dot is treated as a folder.
	var last = uri.substring(uri.lastIndexOf('/') + 1);
	if (last !== '' && last.indexOf('.') === -1) {
		return {
			statusCode: 301,
			statusDescription: 'Moved Permanently',
			headers: { location: { value: uri + '/' } }
		};
	}

	request.uri = '/mainichi-sanku' + uri.substring('/japanese'.length);
	return request;
}
