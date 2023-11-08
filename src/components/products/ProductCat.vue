<template>
  <section>
    <p class="topic-input-text">หมวดหมู่สินค้า <span style="color: red;">*</span> </p>

    <button class="selection-product-cat">
      <p>หมวดหมู่สินค้า</p>
      <ssk-icon
      name="outline-chevron-down"
      color="#6B7280"
      ></ssk-icon>
    </button>
  </section>
</template>

<script setup lang="ts">

</script>

<style scoped>

.topic-input-text{
    font-size: 24px;
}
.selection-product-cat{

  width: 448px;
  display: flex;
  padding: 8px var(--space-16-x, 16px);
  justify-content: space-between;

  border: 1px #E5E7EB solid;
  border-radius: 8px;
  background: white;

  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%; 

}

.selection-product-cat:hover{
  cursor: pointer;
}
</style>