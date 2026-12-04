import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { ref, computed } from 'vue';
import { buildCatalogUrl, calculateBudget, CATEGORY_VALUES, BUDGET_VALUES, SEASON_VALUES } from '../.vitepress/theme/logic.mjs';
import { categories, productRel } from '../.vitepress/theme/site-data.js';

const order = ['view', 'platform', 'category', 'price', 'season', 'use', 'brand', 'sort', 'page', 'limit', 'utm_source', 'utm_medium', 'utm_campaign'];
let cases = 0;
for (const category of CATEGORY_VALUES) {
  for (const price of BUDGET_VALUES) {
    for (const season of SEASON_VALUES) {
      const u = new URL(buildCatalogUrl({ category, price, season }, 'finder'));
      assert.equal(u.origin, 'https://productsite-8wf.pages.dev');
      assert.equal(u.searchParams.get('view'), 'styles');
      assert.equal(u.searchParams.get('platform'), 'sugargoo');
      assert.equal(u.searchParams.get('category'), category);
      assert.equal(u.searchParams.get('price'), price || null);
      assert.equal(u.searchParams.get('season'), season || null);
      assert.equal(u.searchParams.get('utm_source'), 'best_sugargoo_spreadsheets');
      assert.equal(u.searchParams.get('utm_medium'), 'referral');
      assert.equal(u.searchParams.get('utm_campaign'), 'finder');
      const keys = [...u.searchParams.keys()];
      assert.deepEqual(keys, [...keys].sort((a,b) => order.indexOf(a) - order.indexOf(b)));
      assert.equal(new Set(keys).size, keys.length);
      cases++;
    }
  }
}

assert.equal(calculateBudget(['35', '3', '20', '7']), 65);
assert.equal(calculateBudget([0, 0, 0, 0]), 0);
assert.equal(calculateBudget(['0.10', '0.20', '0', '0']), 0.3);
assert.equal(calculateBudget([100000, 100000, 100000, 100000]), 400000);
for (const value of ['', ' ', 'abc', 'Infinity', '-1', '100000.01', NaN, Infinity, null, undefined, {}, []]) {
  assert.equal(calculateBudget([value, 1, 2, 3]), null, String(value));
}
for (const values of [null, undefined, {}, [], [1,2,3], [1,2,3,4,5]]) assert.equal(calculateBudget(values), null);

function setup(name, context, exports) {
  const source = fs.readFileSync(new URL(`../.vitepress/theme/${name}.vue`, import.meta.url), 'utf8');
  const raw = source.match(/<script setup>([\s\S]*?)<\/script>/)[1];
  const body = raw.replace(/^import .*;\s*$/gm, '');
  return vm.runInNewContext(`(function(){${body}; return {${exports.join(',')}}})()`, context);
}
const finder = setup('Finder', { ref, computed, categories, catalog: buildCatalogUrl, productRel }, ['category', 'price', 'season', 'url', 'reset']);
finder.category.value = 'pants';finder.price.value = 'under-30';finder.season.value = 'winter';
assert.equal(new URL(finder.url.value).searchParams.get('category'), 'pants');
assert.equal(new URL(finder.url.value).searchParams.get('season'), 'winter');
finder.reset();
assert.equal(finder.category.value, 'tees');assert.equal(finder.price.value, 'under-20');assert.equal(finder.season.value, '');
const planner = setup('BudgetPlanner', { ref, computed, calculateBudget, Intl }, ['amounts', 'total', 'displayTotal', 'reset']);
assert.equal(planner.total.value,65);assert.equal(planner.displayTotal.value,'$65.00');
planner.amounts.value[0]='';assert.equal(planner.total.value,null);assert.equal(planner.displayTotal.value,'—');
planner.reset();assert.equal(planner.total.value,65);
const secondPlanner = setup('BudgetPlanner', { ref, computed, calculateBudget, Intl }, ['amounts','total']);
planner.amounts.value[0]='50';assert.equal(planner.total.value,80);assert.equal(secondPlanner.total.value,65);
console.log(`PASS: ${cases} valid finder combinations; parameter order and attribution; budget boundaries; Vue computed state, invalid feedback, reset and independent mounts.`);
