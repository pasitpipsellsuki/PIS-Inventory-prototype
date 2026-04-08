<template>
  <div class="main-container">
    <div class="top-section">
      <ssk-icon class="back-arrow-icon" name="solid-chevron-left" size="lg" @click="backToProductList"
        color="#6B7280"></ssk-icon>
      <p class="text-back-arrow-icon" @click="backToProductList" style="cursor: pointer;">
        {{ ComponentInfo.backToProductList }}
      </p>
    </div>

    <div class="content-section">
      <div class="main-content-container">
        <div class="left-content-container">
          <div class="topic-text">
            คุณกำลังจะเพิ่มสินค้า / บริการประเภทใด?
          </div>
          <div class="text-and-cards">

            <div v-for="(card, index) in cards" :key="index" class="card-selection-product-type-1"
              @mouseenter="setHovered(true, index)" @mouseleave="setHovered(false, index)"
              @click="goToAddProduct(card.productType)">
              <div class="card-selection-left-container">
                <div class="topic-product-type-text">
                  <ssk-icon :name="card.icon" size="lg" />
                  {{ card.title }}
                </div>
                <div class="details-product-type-text">
                  <p>{{ card.description }}</p>
                </div>
              </div>
              <div class="card-selection-right-container">
                <ssk-icon size="xl" name="solid-arrow-right-circle"
                  :themeColor="isCardhovered[index] ? 'white' : themeColorMain" />
              </div>
            </div>

          </div>
        </div>

        <div class="right-content-container">
          <transition name="fade" mode="out-in">
            <img
              v-if="isCardhovered[0] == true || (isCardhovered[0] == false && isCardhovered[1] == false && isCardhovered[2] == false)"
              class="image-product-type" src="/PhysicalProduct.png">
            <img v-else-if="isCardhovered[1] == true && (isCardhovered[0] == false && isCardhovered[2] == false)"
              class="image-product-type" src="/DigitalProduct.png">
            <img v-else-if="isCardhovered[2] == true && (isCardhovered[0] == false && isCardhovered[1] == false)"
              class="image-product-type" src="/ServiceProduct.png">
          </transition>
        </div>

      </div>


    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useIframe } from "@/stores/Iframe/Iframe"
import { useProductList } from '@/stores/ProductList/ProductListModule';
import ComponentInfo from '@/locales/select-product-type.json'
import { usePermission } from '@/stores/roleAndPermission/PermissionModule';
import { PermissionListEnum } from '@/entity/Interface/PiniaStore/permissionState';
import { useTheme } from '@/composable/theme';

const { themeColorMain } = useTheme()
const router = useRouter();
const storeIframe = useIframe();
const productListStore = useProductList()
const permissionStore = usePermission()

function backToProductList() {
  const isPIS = storeIframe.appName === ""
  if (isPIS) {
    navigateToProductListPIS()
  } else {
    navigateToProductListOtherPlatform()
  }
}

function navigateToProductListOtherPlatform() {
  const url = new URL(storeIframe.pageMyProduct as string)
  const data = {
    topic: 'pis.product.redirect',
    sender: 'pis.product',
    payload: { origin: url.origin, path: url.pathname }
  }
  window.parent.postMessage(JSON.stringify(data), '*');
}

function navigateToProductListPIS() {
  productListStore.RESET_PRODUCT_FILTER_KEYWORD()
  productListStore.RESET_PRODUCT_FILTER_TYPE()
  router.push({ path: '/product-list', query: { page: productListStore.currentPage, ref_id: storeIframe.refId } });
}

function goToAddProduct(ProductType: string) {
  router.push({ path: `/${ProductType}`, query: { ref_id: storeIframe.refId } });
}

let isCardhovered = ref(Array(3).fill(false));

function setHovered(value: boolean, index: number) {
  isCardhovered.value[index] = value;
}

const cards = [
  {
    title: 'สินค้า Physical',
    icon: 'outline-shopping-bag',
    description: 'เป็นสินค้าที่จับต้องได้ ต้องการพื้นที่คลังในการจัดเก็บ เช่น เสื้อผ้า อาหาร อุปกรณ์เครื่องมือ',
    orangeArrow: '/arrow-right-circle-orange.svg',
    grayArrow: '/arrow-right-circle.svg',
    productType: 'add-product-type/physical'
  },
  {
    title: 'สินค้า Digital',
    icon: 'solid-qr-code',
    description: 'เป็นสินค้าที่จับต้องไม่ได้ แต่ใช้งานได้ทางช่องทางดิจิทัล เช่น Ebooks, Gift voucher, Code redemption',
    orangeArrow: '/arrow-right-circle-orange.svg',
    grayArrow: '/arrow-right-circle.svg',
    productType: 'add-product-type/digital'
  },
  {
    title: 'บริการ Service',
    icon: 'solid-scissors',
    description: 'เป็นสินค้ารูปแบบบริการ ไม่ต้องการคลังสินค้าในการจัดเก็บ เช่น การนวด การทำผม การดูดวง',
    orangeArrow: '/arrow-right-circle-orange.svg',
    grayArrow: '/arrow-right-circle.svg',
    productType: 'add-product-type/service'
  },
];

onMounted(() => {
  permissionStore.checkPermission(PermissionListEnum.CREATE)
});

</script>

<style scoped>
.main-container {
  display: flex;
  width: 1288px;
  height: 952px;
  padding: 20px 100px 80px 100px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 60px;
  flex: 1 0 0;
}

.top-section {
  color: var(--color-brand-secondary-6, #F97316);

  display: flex;
  padding: 8px;
  align-items: flex-start;
  gap: 10px;
  align-self: stretch;
}

.main-content-container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 1088px;
  height: 508px;
}


.content-section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-24x, 24px);
  align-self: stretch;

  width: 1088px;
  height: 508px;
}

.text-and-cards {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-24x, 24px);
}

.content-section-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-24x, 24px);
  align-self: stretch;
}

.topic-text {
  color: var(--color-text-default, #1F2937);

  font-family: "DB HeaventRounded";
  font-size: 52px;
  font-style: normal;
  font-weight: 700;
  line-height: 100%;
  margin-bottom: 24px;
}

.card-selection-product-type-1 {
  display: flex;
  width: 620px;
  height: 128px;
  padding: 20px 32px;
  align-items: center;
  gap: var(--space-16x, 16px);

  border-radius: 12px;
  border: 1px solid var(--Base-Color-Gray-300, #D1D5DB);
  background: #FFF;

  transition: background-color 0.15s ease;
}

.card-selection-product-type-1:hover {
  cursor: pointer;
  background-color: var(--color-primary-500, #F97316);
  border-radius: 12px;
  border: 1px solid var(--color-primary-500, #F97316);
  box-shadow: 0px 0px 0px 0px rgba(17, 24, 39, 0.09), 0px 1px 2px 0px rgba(17, 24, 39, 0.09), 0px 4px 4px 0px rgba(17, 24, 39, 0.08), 0px 10px 6px 0px rgba(17, 24, 39, 0.04), 0px 18px 7px 0px rgba(17, 24, 39, 0.00), 0px 27px 8px 0px rgba(17, 24, 39, 0.00);

}

.card-selection-product-type-1:hover .topic-product-type-text,
.card-selection-product-type-1:hover .details-product-type-text,
.card-selection-product-type-1:hover .icon-back-arrow,
.card-selection-product-type-1:hover .outline-arrow-right-circle {
  color: var(--color-text-inverse, #FFF);
}

.card-selection-left-container {
  width: 508px;
  height: 88px;

  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  flex: 1 0 0;
}

.topic-product-type-text {
  color: var(--color-primary-500, #F97316);

  font-family: "DB HeaventRounded";
  font-size: 28px;
  font-style: normal;
  font-weight: 700;
  line-height: 100%;

  display: flex;
  gap: 12px;
}

.details-product-type-text {
  color: var(--color-text-default, #1F2937);

  font-family: "DB HeaventRounded";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.image-product-type {
  width: 319px;
  height: 319px;

}

.right-content-container {
  align-self: center;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.back-arrow-icon:hover {
  cursor: pointer;
}

.text-back-arrow-icon {
  color: var(--color-text-secondary, #6B7280);

  font-family: "DB HeaventRounded";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}
</style>