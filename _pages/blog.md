---
permalink: /blog/
title: "Blog"
layout: default
---
{% assign posts = site.blog | sort: 'date' | reverse %}
<header class="blog-intro section-heading">
  <div>
    <h1>Blog<span class="spark" aria-hidden="true">✦</span></h1>
    <p>Notes on robot learning, diffusion models, and embodied AI.</p>
    <div class="post-search" role="search">
      <i class="fas fa-magnifying-glass" aria-hidden="true"></i>
      <input id="blog-search-input" type="search" aria-label="Search posts" placeholder="Search posts, topics, or tags">
      <button id="blog-search-clear" type="button" aria-label="Clear search"><i class="fas fa-xmark" aria-hidden="true"></i></button>
    </div>
  </div>
  <img src="{{ '/images/robot-notes.webp' | relative_url }}" width="1200" height="533" alt="">
</header>
<div class="blog-bar">
  <span id="blog-search-status" aria-live="polite">{{ posts.size }} posts</span>
  <a href="{{ '/categories/' | relative_url }}">Topics</a>
  <a href="{{ '/tags/' | relative_url }}">Tags</a>
  <a href="{{ '/year-archive/' | relative_url }}">Archive</a>
</div>
<div class="post-list">
  {% for post in posts %}
  {% capture keywords %}{{ post.title }} {{ post.excerpt | strip_html }} {{ post.categories | join: ' ' }} {{ post.tags | join: ' ' }}{% endcapture %}
  <article class="blog-card" data-blog-search="{{ keywords | downcase | escape }}">
    <div>
      <div class="post-meta">
        <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %d, %Y" }}</time>
        <span>{{ post.categories | first | replace: '-', ' ' }}</span>
        {% if post.read_time %}<span>{% include read-time.html %}</span>{% endif %}
      </div>
      <h2 lang="zh-CN"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2>
      <p lang="zh-CN">{{ post.excerpt | strip_html }}</p>
    </div>
    {% if post.cover %}<img src="{{ post.cover | relative_url }}" alt="" loading="lazy">{% endif %}
  </article>
  {% endfor %}
</div>
<p id="blog-search-empty" hidden>No posts match your search.</p>
<script src="{{ '/assets/js/blog-search.js' | relative_url }}" defer></script>
