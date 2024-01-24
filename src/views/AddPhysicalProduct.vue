<template>
  <div class="main-container">

    <div class="nav-bar">

      <div class="top-nav-section">
        <div class="nav-header-text">เพิ่มสินค้า Physical</div>
      </div>

      <div class="buttom-nav-section">
        <div class="nav-tab-bar"> a-b-c</div>
      </div>

    </div>

    <div class="basic-info-container">

      <div class="topic-info">
        <ssk-text size="lg" color="black.900" fontWeight="bold">Basic Info.</ssk-text>
      </div>
      <div class="divider"></div>
      <div class="section-info-input">

      </div>

    </div>

    <div class="assets-container">
      <div class="topic-info">
        <ssk-text size="lg" color="black.900" fontWeight="bold">Assets</ssk-text>
        <p class="description-text">สามารถอัปโหลดไฟล์ใดก็ได้ที่เกี่ยวข้องกับสินค้านี้ เช่น รูปภาพ เอกสาร คู่มือการใช้งาน
        </p>
      </div>
      <div class="divider"></div>
    </div>

    <div class="variation-container">
      <div class="topic-info">
        <ssk-text size="lg" color="black.900" fontWeight="bold">Variations</ssk-text>
      </div>
      <div class="divider"></div>
    </div>

    <div class="setting-container">
      <div class="topic-info">
        <ssk-text size="lg" color="black.900" fontWeight="bold">Setting</ssk-text>
      </div>
      <div class="divider"></div>
    </div>
  </div>
</template>

<script setup lang="ts">

</script>

<style scoped>
.main-container {
  width: 1128px;

  display: inline-flex;
  padding: var(--Measurement-0, 180px) var(--space-40x, 40px) var(--space-32x, 32px) var(--space-40x, 40px);
  flex-direction: column;
  align-items: center;
  gap: var(--space-24x, 24px);

  border-radius: var(--Measurement-0, 0px);
  background: var(--color-bg-default, #FFF);
}

.basic-info-container {
  display: flex;
  width: 1048px;
  height: 494px;
  padding: var(--space-24x, 24px) var(--space-32x, 32px);
  flex-direction: column;
  align-items: flex-start;

  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);

}

.topic-info {
  display: flex;
  width: 984px;
  flex-direction: column;
  align-items: flex-start;
  background: var(--color-bg-default, #FFF);
}

.divider {
  border-radius: var(--Measurement-0, 0px);
  background: var(--color-stroke-divider, #E5E7EB);
  width: 984px;
  height: var(--Measurement-0, 1px);
  margin-top: 16px;
  margin-bottom: 24px;
}

.input-1 {
  width: 200px;
}


.assets-container {
  display: flex;
  width: 1048px;
  min-width: 1000px;
  height: 540px;
  padding: var(--space-24x, 24px) var(--space-32x, 32px);
  flex-direction: column;
  align-items: center;

  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);
}

.description-text {
  color: var(--color-text-secondary, #6B7280);

  /* DB HeaventRounded/Base/24px - Regular */
  font-family: "DB HeaventRounded";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;

}

.variation-container {
  display: flex;
  width: 1048px;
  padding: var(--space-24x, 24px) var(--space-32x, 32px);
  flex-direction: column;
  align-items: flex-start;
  height: 986px;
  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);
}

.setting-container {
  display: flex;
  width: 1048px;
  padding: var(--space-40x, 40px);
  flex-direction: column;
  align-items: flex-start;


  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);
}

.nav-bar {
  display: flex;
  width: 1048px;
  padding: var(--space-32x, 32px) var(--space-24x, 24px) var(--space-16x, 16px) var(--space-24x, 24px);
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: var(--space-24x, 24px);

  background: var(--color-bg-default, #FFF);
  box-shadow: 0px 0px 0px 0px rgba(17, 24, 39, 0.09), 0px 1px 2px 0px rgba(17, 24, 39, 0.07), 0px 3px 3px 0px rgba(17, 24, 39, 0.05), 0px 7px 4px 0px rgba(17, 24, 39, 0.03), 0px 12px 5px 0px rgba(17, 24, 39, 0.01), 0px 19px 5px 0px rgba(17, 24, 39, 0.00);
  

  position:fixed; 
  left:40px;
  top:0;
  z-index:200; 
}

.top-nav-section{
  display: flex;
  align-self: flex-start;

}

.nav-header-text {
  color: var(--Black, var(--Base-Color-Gray-1000, #000));

  font-family: "DB HeaventRounded";
  font-size: 36px;
  font-style: normal;
  font-weight: 700;
  line-height: 100%;
}
</style>