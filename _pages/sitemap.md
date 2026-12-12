---
layout: archive
permalink: /sitemap/
title: Sitemap
---
<nav class="blog-bar" aria-label="Site sections">
  <a href="{{ '/' | relative_url }}">Home</a>
  <a href="{{ '/publications/' | relative_url }}">Publications</a>
  <a href="{{ '/blog/' | relative_url }}">Blog</a>
  <a href="{{ '/tags/' | relative_url }}">Tags</a>
  <a href="{{ '/terms/' | relative_url }}">Privacy</a>
  <a href="{{ '/sitemap.xml' | relative_url }}">XML ↗</a>
</nav>
<div class="sitemap-links">
<h2>Publication details</h2>
{% for post in site.publications reversed %}
  {% include post-row.html %}
{% endfor %}
<h2>Blog</h2>
{% assign posts = site.blog | sort: 'date' | reverse %}
{% for post in posts %}
  {% include post-row.html %}
{% endfor %}
</div>
