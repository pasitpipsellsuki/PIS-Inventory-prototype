<template>
  <section>
    <ssk-theme-provider>
      <ssk-i18n-provider>
        <div class="wrapper">
          <ssk-button themecolor="primary" size="md"> ยกเลิก</ssk-button>
          <ssk-button themecolor="secondary" size="md"> บันทึกสินค้า</ssk-button>
        </div>
      </ssk-i18n-provider>
    </ssk-theme-provider>
  </section>
</template>

<style>
.wrapper {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 100px;
}
</style>
