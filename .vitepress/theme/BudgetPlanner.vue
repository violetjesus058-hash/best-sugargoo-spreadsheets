<script setup>
import { computed, ref } from 'vue';
import { calculateBudget } from './logic.mjs';
import Icon from './Icon.vue';
const amounts = ref(['35', '3', '20', '7']);
const labels = ['Items subtotal', 'Domestic shipping', 'International shipping', 'Fees, tax & extras'];
const total = computed(() => calculateBudget(amounts.value));
const displayTotal = computed(() => total.value === null ? '—' : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(total.value));
function reset() { amounts.value = ['35', '3', '20', '7']; }
</script>

<template>
  <section id="budget" class="budget-section section-wrap" aria-labelledby="budget-title">
    <div class="budget-copy"><span class="eyebrow">THE PRICE TAG IS JUST THE START</span><h2 id="budget-title">Small haul.<br>No surprise bill.</h2><p>Keep some room in your budget for the journey from the seller to the warehouse, then from China to you.</p><p>Use your own estimates here. This adds the amounts you enter; it does not fetch shipping rates or calculate tax for your country.</p><a class="text-link" href="/shipping-budget">Understand the full shipping budget <Icon name="arrow" /></a></div>
    <div class="budget-tool"><div class="tool-heading"><span>YOUR HAUL BUDGET</span><span>USD</span></div><p class="fine-print">The starting figures are an editable example, not a quote.</p><div class="budget-fields"><div v-for="(label, index) in labels" :key="label" class="cost-field"><label :for="`cost-${index}`">{{ label }}</label><div class="money-input"><span aria-hidden="true">$</span><input :id="`cost-${index}`" v-model="amounts[index]" type="number" inputmode="decimal" min="0" max="100000" step="0.01" :aria-invalid="total === null ? 'true' : 'false'" aria-describedby="budget-help"></div></div></div><div class="budget-result" aria-live="polite" aria-atomic="true"><span>Estimated total</span><strong>{{ displayTotal }}</strong></div><p id="budget-help" class="fine-print" :class="{ error: total === null }">{{ total === null ? 'Enter a number from 0 to 100,000 in each field. Use 0 when a cost does not apply.' : 'The total is only as complete as your entries. Confirm current fees and destination rules before paying.' }}</p><button class="reset" type="button" @click="reset">Restore example</button></div>
  </section>
</template>
