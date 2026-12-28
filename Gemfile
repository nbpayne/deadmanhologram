source 'https://rubygems.org'

# GitHub Pages ignores this Gemfile and builds with its own pinned versions
# (github-pages 233: Jekyll 3.10). These pins match those versions.
# We don't use the github-pages gem here because it forces safe mode in
# production builds, which blocks CloudCannon's cloudcannon-jekyll plugin.
gem 'jekyll', '3.10.0'
gem 'kramdown', '2.4.0'
gem 'kramdown-parser-gfm', '1.1.0'
gem 'rouge', '3.30.0'

group :jekyll_plugins do
  gem 'jekyll-feed', '0.18.0'
  gem 'jekyll-seo-tag', '2.9.1'
  gem 'jekyll-sitemap', '1.4.0'
  gem 'jekyll-redirect-from', '0.17.0'
end

gem 'webrick', '~> 1.7'
