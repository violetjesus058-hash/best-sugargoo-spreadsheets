<script setup>
import { computed, ref } from 'vue';
import { categories, catalog, productRel } from './site-data.js';
import Icon from './Icon.vue';
const category = ref('tees');
const price = ref('under-20');
const season = ref('');
const url = computed(() => catalog({ category: category.value, price: price.value, season: season.value }, 'finder'));
function reset() {
  category.value = 'tees';
  price.value = 'under-20';
  season.value = '';
}
</script>

<template>
  <section id="finder" class="finder section-wrap" aria-labelledby="finder-title">
    <div class="finder-intro"><span class="eyebrow">A LITTLE LESS SCROLLING</span><h2 id="finder-title">Find your next<br>everyday piece.</h2><p>A category, an item budget, a season.<br>Open a focused view in the product catalog.</p><a class="text-link" href="/capsule-wardrobe">Not sure where to start? Read the wardrobe edit <Icon name="arrow" /></a></div>
    <div class="finder-form">
      <div class="field"><label for="find-category">I’m looking for</label><select id="find-category" v-model="category"><option v-for="item in categories" :key="item.value" :value="item.value">{{ item.label }}</option></select></div>
      <div class="field"><label for="find-price">My item budget</label><select id="find-price" v-model="price"><option value="">Any item price</option><option value="under-10">Under $10</option><option value="under-20">Under $20</option><option value="under-30">Under $30</option><option value="under-50">Under $50</option></select></div>
      <div class="field"><label for="find-season">For the season</label><select id="find-season" v-model="season"><option value="">Any season</option><option value="spring">Spring</option><option value="summer">Summer</option><option value="autumn">Autumn</option><option value="winter">Winter</option></select></div>
      <a class="button dark finder-button" :href="url" target="_blank" :rel="productRel">See matching finds <Icon name="external" /></a>
      <p class="fine-print">USD item prices only, before shipping and fees. Season tags may be inferred; check the item itself. Too few results? Remove a filter on the catalog.</p>
      <button class="reset" type="button" @click="reset">Reset choices</button>
    </div>
  </section>
</template>
