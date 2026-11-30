import { defineConfig } from 'vitepress'
const hostname = 'https://oopbuyspreadsheet-withqc.com'
const siteTitle = "Oopbuy Spreadsheet with QC | How to Read QC Photos Before You Pay"
const siteDescription = "A practical guide to reading Oopbuy QC photos: what to check on clothing, sneakers, bags and watches, when to ask for more photos, plus category shortcuts to start shopping."
export default defineConfig({
  title: siteTitle,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: 'with-subfolders',
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#3fb950' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: siteTitle }],
    ['meta', { property: 'og:description', content: siteDescription }],
    ['meta', { property: 'og:url', content: hostname }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: siteTitle }],
    ['meta', { name: 'twitter:description', content: siteDescription }],
  ],
  themeConfig: {
    logo: '/favicon.png',
    siteTitle: "Oopbuy Spreadsheet with QC",
    nav: [
      { text: "Home", link: "/" },
      { text: "QC Guide", link: "/qc-guide/" },
      { text: "Checklist", link: "/qc-checklist/" },
      { text: "Sneakers", link: "https://productsite-8wf.pages.dev/?view=styles&platform=oopbuy&category=sneakers" },
      { text: "Hoodies", link: "https://productsite-8wf.pages.dev/?view=styles&platform=oopbuy&category=hoodies" },
      { text: "All Finds", link: "https://productsite-8wf.pages.dev/?view=styles&platform=oopbuy" },
      { text: "Privacy", link: "/privacy-policy/" }
    ],
    sidebar: false,
    outline: false,
  },
  sitemap: { hostname },
})
