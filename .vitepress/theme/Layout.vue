<script setup>
import { computed, ref, watch } from 'vue';
import { Content, useData } from 'vitepress';
import HomePage from './HomePage.vue';
import SiteFooter from './SiteFooter.vue';
import Icon from './Icon.vue';
import { siteName, guides, catalog, discord, productRel, communityRel } from './site-data.js';
const { page, frontmatter } = useData();
const isHome = computed(() => frontmatter.value.layout === 'home');
const isGuide = computed(() => guides.some(guide => page.value.relativePath === guide.href.slice(1) + '.md'));
const related = computed(() => guides.filter(guide => page.value.relativePath !== guide.href.slice(1) + '.md').slice(0, 2));
const mobileMenu = ref(null);
function closeMenu() { if (mobileMenu.value) mobileMenu.value.open = false; }
watch(() => page.value.relativePath, closeMenu);
</script>

<template>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <div class="top-note">Everyday finds for different styles. Compare the fit. Know the full cost.<a href="/#reading">Read the guides <span aria-hidden="true">↗</span></a></div>
  <header class="site-header"><div class="header-inner"><a class="brand" href="/" :aria-label="siteName + ' home'"><img src="/favicon.png" :alt="siteName + ' everyday wardrobe guide logo'" width="46" height="46"><span>best sugargoo<span>spreadsheets<span class="wordmark-dot">.</span></span></span></a><nav class="desktop-nav" aria-label="Main navigation"><a href="/#collections">The finds</a><a href="/#finder">Find your piece</a><a href="/#reading">The guides</a><a :href="discord" target="_blank" :rel="communityRel">Community <Icon name="external" /></a></nav><a class="button small header-cta" :href="catalog({}, 'nav')" target="_blank" :rel="productRel">Browse catalog <Icon name="external" /></a><details ref="mobileMenu" class="mobile-menu"><summary>Menu <span aria-hidden="true">+</span></summary><nav aria-label="Mobile navigation" @click="closeMenu"><a href="/#collections">The finds</a><a href="/#finder">Find your piece</a><a href="/#reading">The guides</a><a :href="catalog({}, 'nav_mobile')" target="_blank" :rel="productRel">Browse catalog ↗</a><a :href="discord" target="_blank" :rel="communityRel">Discord community ↗</a></nav></details></div></header>

  <HomePage v-if="isHome" />
  <main v-else-if="page.isNotFound" id="main-content" class="not-found section-wrap"><span class="eyebrow">NOT IN THIS WARDROBE</span><h1>This page isn’t here.</h1><p>The link may have moved. Try the collections or our beginner guide instead.</p><a class="button dark" href="/">Back to the finds <Icon name="arrow" /></a></main>
  <main v-else id="main-content" class="article-shell section-wrap"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>{{ frontmatter.kicker || 'The guide' }}</span></nav><div class="article-grid"><article class="article-content"><div class="article-meta"><span class="eyebrow">{{ frontmatter.kicker || 'THE EVERYDAY WARDROBE EDIT' }}</span><span v-if="frontmatter.readTime">{{ frontmatter.readTime }}</span></div><Content class="prose" /><section v-if="isGuide" class="related-reading" aria-label="Related reading"><h2>Keep the useful reading going.</h2><a v-for="guide in related" :key="guide.href" :href="guide.href">{{ guide.title }} <Icon name="arrow" /></a></section></article><aside class="article-aside"><div class="aside-box sand"><Icon name="hanger" /><span class="eyebrow">PUT THE GUIDE TO WORK</span><h2>One useful piece<br>at a time.</h2><p>Choose a category and an item budget. Compare the details before paying.</p><a class="button dark" :href="catalog({}, 'article')" target="_blank" :rel="productRel">Browse the finds <Icon name="external" /></a><a class="text-link" href="/#finder">Choose your filters <Icon name="arrow" /></a></div><div class="aside-community"><h2>A question about a find?</h2><p>Ask the community about products or after-sales experiences. Use your agent’s account support for official order action.</p><a class="text-link" :href="discord" target="_blank" :rel="communityRel">Talk on Discord <Icon name="external" /></a></div></aside></div></main>

  <SiteFooter />
</template>
