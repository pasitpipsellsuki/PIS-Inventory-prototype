<template>
  <div class="table-contant-container">
    <div class="table">
      <table>
        <thead>
            <tr id="table-row-header">
              <th v-for="(column, index) in headTable" :key="index" id="table-header" :class="getHeaderClass(index)"> 
                {{ column }}
                <ssk-icon v-if="index !== 'id' && index !== 'productImage'&& index !== 'actioncolumn' " name="solid-bars-arrow-down"
                color="#6B7280" class="icon-sort"
                ></ssk-icon>

              </th>
            
            </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in dataTable" :key="index" id="table-row-data" >
          <td v-for="(data, columnIndex) in item" :key="columnIndex" id="table-data" :class="getTableDataClass(columnIndex)"> 
              <img v-if="columnIndex  === 'productImage'" :src="data" alt="Product Image"  class="fit-image"/>
              <div v-if="columnIndex  === 'productCode'" class="product-code-column">
                <span >{{ data }}</span>
                <span class="skk-icon-copy" @click="onClickCopyProductCode(data)">
                  <ssk-icon name="outline-clipboard-document" Size="xs"></ssk-icon>
                </span>
              </div>
              <span v-if="columnIndex !== 'productImage' && columnIndex !== 'productCode'">{{ data }}</span>
          </td> 
          <td id="table-data-action"> 
            <ssk-icon name="solid-ellipsis-vertical" class="icon-action" @click="toggleModal(item.id, $event)" ></ssk-icon>
            <EditAndDeleteProductModal 
            v-if="modalStates[item.id]" 
            @close="closeModal(item.id)"
            @outsideClick="closeModal(item.id)"
            :iconPosition="iconPosition"
            :key="item.id"
            >
            </EditAndDeleteProductModal>
          </td>
          </tr>
        </tbody>

          <div v-if="!dataTable.length" class="no-table-content">
            <div id="no-table-content-inner-box">
              <img src="src/assets/images/Search.svg">
              <p id="no-table-content-text">ไม่มีรายการสินค้า กรุณาเพิ่มสินค้าใหม่</p>
              <ssk-button  themeColor="secondary" variant="outline">
                <ssk-icon name="solid-plus-small"></ssk-icon>
                เพิ่มสินค้า
              </ssk-button>
            </div>
        </div>
      </table>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Ref } from 'vue'
import type { Product } from "../../../entity//Type/Product/Product"
import  EditAndDeleteProductModal from '../../basecomponents/EditAndDeleteProductModal.vue'

const headTable = {
  id : "#",
  productImage: "",
  productName : "ชื่อ/ข้อมูลสินค้า/ตัวเลือก",
  productCode : "รหัสสินค้า",
  productSKU : "SKU",
  productPrice: "ราคา", 
  productDate: "วันที่เพิ่ม/แก้ไขล่าสุด",
  actioncolumn: ""
}

const dataTable: Ref<Product[]>  = ref([ 
  {id: "1", productImage:"src/assets/images/1.jpg", productName: "S1", productCode: "684-8735", productSKU: "SK684", productPrice: "7,000", productDate: "2020-05-01 06:05:46"},
  {id: "2", productImage:"src/assets/images/2.jpg", productName: "S2", productCode: "684-8736", productSKU: "SK684", productPrice: "7,000", productDate: "2020-05-01 06:05:46"},
  {id: "3", productImage:"src/assets/images/3.jpg", productName: "S3", productCode: "684-8737", productSKU: "SK684", productPrice: "7,000", productDate: "2020-05-01 06:05:46"},
  {id: "4", productImage:"src/assets/images/4.jpg", productName: "S4", productCode: "684-8738", productSKU: "SK684", productPrice: "7,000", productDate: "2020-05-01 06:05:46"},
  {id: "5", productImage:"src/assets/images/5.jpg", productName: "S5", productCode: "684-8739", productSKU: "SK684", productPrice: "7,000", productDate: "2020-05-01 06:05:46"},
  {id: "6", productImage:"src/assets/images/6.jpg", productName: "S6", productCode: "684-8740", productSKU: "SK684", productPrice: "7,000", productDate: "2020-05-01 06:05:46"},
  {id: "7", productImage:"src/assets/images/7.jpg", productName: "S7", productCode: "684-8741", productSKU: "SK684", productPrice: "7,000", productDate: "2020-05-01 06:05:46"},
  {id: "8", productImage:"src/assets/images/8.jpg", productName: "S8", productCode: "684-8742", productSKU: "SK684", productPrice: "7,000", productDate: "2020-05-01 06:05:46"},
  {id: "9", productImage:"src/assets/images/9.jpg", productName: "S9", productCode: "684-8743", productSKU: "SK684", productPrice: "7,000", productDate: "2020-05-01 06:05:46"},
  {id: "10", productImage:"src/assets/images/9.jpg", productName: "S10", productCode: "684-8744", productSKU: "SK684", productPrice: "7,000", productDate: "2020-05-01 06:05:46"},

]);


const getHeaderClass = (index: string) => {
  return `header-${index}`;
};

const getTableDataClass = (columnIndex: string) => {
  return `table-${columnIndex}`;
};

async function onClickCopyProductCode(productCode: string){
  try {
    const textToCopy = productCode;
    await navigator.clipboard.writeText(textToCopy);
    //@TODO Post API to success message to the user
  } catch (error) {
    console.error('Error copying text to clipboard:', error);
    //@TODO Post API show an error message to the user
  }
}

const modalStates = ref<object|any>({});
const iconPosition = ref({ top: 0, left: 0 });

const toggleModal = (itemId: string, event: MouseEvent) => {
  iconPosition.value = {
    top: event.clientY,
    left: event.clientX,
  };
  modalStates.value[itemId] = !modalStates.value[itemId];
};

const closeModal = (itemId: string) => {
  modalStates.value[itemId] = false;
};


</script>

<style scoped>
.icon-action{
  position: relative;
}
.icon-action:hover{
  cursor: pointer;
}

.icon-sort:hover{
  cursor: pointer;
}

.table-contant-container{
  width: 1274px;
  height: 764px;
  display: flex;
  
}

table {
  width: 1274px;
  height: 764px;
  border-collapse: collapse;
}

th {
    display: flex;
    padding: 12px 24px;
    align-items: center;
    gap: 8px;
    align-self: stretch;
    background: var(--color-bg-default-darker, #F9FAFB);
}


#table-header {
display: flex;
height: 48px;

color: var(--color-text-default, #1F2937);
font-family: DB HeaventRounded;
font-size: 20px;
font-style: normal;
font-weight: 500;
line-height: 100%;

border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);

}

#table-row-header{
  display: flex;
  height: 48px;
}

.header-id {
  max-width: 43px;

  display: flex;
  padding: 12px 20px; 
  
  align-items: flex-end;
  align-self: stretch;
}

.header-productImage {
  width: 96px;

  display: flex;
  padding: 12px 24px;
  align-items: flex-end;
  align-self: stretch;
 
}

.header-productName {
  width: 238px;

  display: flex;
  padding: 12px 24px;
  align-items: flex-end;
  gap: 4px;
  align-self: stretch;


}

.header-productCode {
  width: 238px;
  
  display: flex;
  height: 48px;
  padding: 12px 24px;
  align-items: flex-end;
  gap: 4px;
  align-self: stretch;
 
  
}

.header-productSKU {
  width: 238px;
  
  display: flex;
  padding: 12px 24px;
  align-items: flex-end;
  gap: 4px;
  align-self: stretch;
}

.header-productPrice {
  width: 146px;

  display: flex;
  padding: 12px 24px;
  align-items: flex-end;
  gap: 4px;
  align-self: stretch;
  
}

.header-productDate {
  width: 203px;

  display: flex;
  padding: 12px 24px;
  align-items: flex-end;
  gap: 4px;
  align-self: stretch;
  
}

.header-actioncolumn{
  display: flex;
  height: 48px;
  width: 70px;
  padding: 12px 24px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  align-self: stretch;
}

#header-action{
  width: 72px;
  height: 42px;
  display: flex;
  padding: 12px 24px;
  align-items: flex-end;
  gap: 8px;
  align-self: stretch;


  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);

}

#table-data {
  max-height: 72px;
  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);

  display: flex;
  align-items: center; 

  font-size: 24px;
}


#table-row-data {
  height: 72px;
  display: flex;
  align-items: center; 
 
  /* Font in Data Table */ 
  font-family: DB HeaventRounded;
  font-size: 24px;
}

.table-id{
  display: flex;
  width: 43px;
  
  justify-content: center;
  align-items: center;
  align-self: stretch;
  gap: 8px;
  
  color: var(--color-text-secondary, #6B7280);

}

.table-productImage{
  display: flex;
  width: 96px;
  
  padding: var(--space-16-x, 16px) 24px;
  align-items: center;
  align-self: stretch;
  gap: 8px;

}

.fit-image{
  width: 100%;
  height: 48px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--color-stroke-default, #E5E7EB);

}

.table-productName{
  display: flex;
 
  width: 238px;
  padding: var(--space-16-x, 16px) 24px;
  justify-content: space-between;
  align-items: center;
  align-self: stretch;

  color: var(--color-text-default, #1F2937);
}

.table-productCode{
  display: flex;

  width: 238px;
  padding: var(--space-16-x, 16px) 24px;

  
  gap: 8px;
  align-self: stretch;
  color: #6B7280;
  
}

.table-productSKU{
  display: flex;
  width: 238px;
  padding: var(--space-16-x, 16px) 24px;
  align-items: center;
  gap: 8px;
  align-self: stretch;
  color: #6B7280;
}

.table-productPrice{
  display: flex;
  width: 146px;
  padding: var(--space-16-x, 16px) 24px;
  align-items: center;
  gap: 8px;
  align-self: stretch;
  color: #6B7280;
}

.table-productDate{
  display: flex;
  width: 203px;
  padding: 16px 24px;
  align-items: center;
  gap: 8px;
  align-self: stretch;
  color: #6B7280;
}



#table-data-action{
  display: flex;
  height: 72px;
  width: 71px;
  padding: 12px 24px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  align-self: stretch;

  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
}

.no-table-content{
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}

#no-table-content-inner-box {
  width: 132px;


  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  color: var(--color-text-secondary, #6B7280);
  text-align: center;


}

#no-table-content-text{
  color: var(--color-text-secondary, #6B7280);
  text-align: center;

  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%; 
}



.product-code-column{
  display: flex;

  width: 100%;
  height: 100%;
  
  align-items: center;
  justify-content: space-between;
}

.product-code-column .skk-icon-copy ssk-icon {
  display: none;
  width: 16px; /* Set your desired width */
  height: 16px; /* Set your desired height */
  margin-bottom: 8px;
}

.product-code-column:hover .skk-icon-copy ssk-icon {
  display: block; /* or block, depending on your needs */
  cursor: pointer;
}

</style>