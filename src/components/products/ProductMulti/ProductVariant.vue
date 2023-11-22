<template>
  <div>
      <p class="topic-input-text">สินค้าหลายแบบ</p>
      <p class="sub-topic-input-text">เพิ่มตัวเลือกของสินค้า ให้ลูกค้าของคุณ เช่น สี รูปแบบ ขนาด รุ่น</p>

      <div class="inner-container">
          <p class="topic-add-text">ตัวเลือกสินค้า</p>
          <button @click="test()" class="button-add-variant"> <ssk-icon name="solid-plus-small" themeColor="scondary"></ssk-icon> เพิ่มตัวเลือก</button>
      </div>
 <!-- //outline-plus-small -->
  </div>
</template>

<script setup lang="ts">
function test() {
  // console.log("Testing")
}
</script>

<style scoped>
.topic-input-text{
  font-size: 24px;
}

.sub-topic-input-text{
  font-size: 24px;
  color: #6B7280
}

.inner-container{
  border: 1px #E5E7EB solid;
  border-radius: 8px;

  margin-top: 40px;
  padding: 24px;

  background-color: #F9FAFB;
}

.topic-add-text{
  font-size: 24px;
}

.button-add-variant{
  
  justify-content: center; 
  align-items: center; 
  gap: 8px; 
  display: inline-flex;

  margin-top: 24px;

  width: 872px;
  height: 40px;

  padding-left: 16px;
  padding-right: 16px;
  padding-top: 8px;
  padding-bottom: 8px;

  border-radius: 8px;
  border: 1px #1B8BF5 dashed;

  background: white;

  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  color: #1B8BF5;
  font-weight: 400;
  line-height: 100%; 

}

.button-add-variant:hover{
  cursor: pointer;
  color: #1a77ce;
}
</style>