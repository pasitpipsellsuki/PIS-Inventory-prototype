<template>
  <section>
    <p class="toppic-text">รูปภาพสินค้า</p>
    <div class="main-container">
            <draggable
                :list="items"
                :disabled="false"
                item-key="name"
                class="image-grid-container"
                ghost-class="ghost"
                animation="200"
                group="people"
                @start="dragging = true"
                @end="dragging = false"
                >
                <template #item="{ element, index}" >
                  <div 
                  class="image-grid-container-child"
                  :class="{ 'item1': index === 0 }"
                  :style="{ 
                  backgroundImage: `url('${element.img_url}')`, 
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: element.img_url ? 'cover' : 'auto',
                  }"
                  >
                    <div 
                    class="image-grid-container-child-content"
                    :class="{ 'item1-content': index === 0 }"
                    @mouseover="setHoveredItem(index)"
                    @mouseleave="setHoveredItem(null)"
                    >
                      <button 
                      class="edit-button"
                      v-if="index === hoveredItem"
                      >
                      <ssk-icon 
                      name="outline-pencil" color="#EC5E2A" size="xs"
                      backgroundColor="#ffffff"
                      ></ssk-icon>
                      </button>

                      <button  
                      class="delete-button"
                      v-show="index === hoveredItem"
                      >
                      <ssk-icon 
                      name="outline-trash" color="#E11D48" size="xs"
                      backgroundColor="#ffffff"
                      ></ssk-icon>
                      </button>
              
                    </div>
                    <div
                    class="thumbnail-banner"
                    v-if="index === 0 "
                    >
                    อัปโหลด/แก้ไข ภาพปก
                    </div>
                  </div>
                </template>
            </draggable>
    </div>
  </section>
</template>

<script setup lang="ts">
import draggable from 'vuedraggable'
import { ref,toRaw } from 'vue'

const dragging = ref(false);
const hoveredItem = ref(null);

const setHoveredItem = (index : any) => {
  hoveredItem.value = index;
};

const items= ref([
        { id: 1, content: '1', img_url: '/src/assets/images/1.jpg' },
        { id: 2, content: '2', img_url: '/src/assets/images/2.jpg'  },
        { id: 3, content: '3', img_url: '/src/assets/images/3.jpg'  },
        { id: 4, content: '4', img_url: '/src/assets/images/4.jpg'  }, 
        { id: 5, content: '5', img_url: '/src/assets/images/5.jpg'  },
        { id: 6, content: '6', img_url: '/src/assets/images/6.jpg'  },
        { id: 7, content: '7', img_url: '/src/assets/images/7.jpg'  },
        { id: 8, content: '8', img_url: '/src/assets/images/8.jpg'  },
        { id: 9, content: '9', img_url: '/src/assets/images/9.jpg'  },
])
</script>

<style scoped>
.main-container{
  display: flex;
  margin-top: 16px;
  padding: 24px;

  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-divider, #E5E7EB);
  background: var(--color-bg-default-darker, #F9FAFB);
  gap: var(--space-16-x, 16px);
 
  justify-content: flex-end;
  
}

.toppic-text{
  font-size: 24px;
  margin: 0;
}

.image-grid-container{
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(2, 1fr);

  gap: 16px;
  height: 280px;
  width: 873px;
 
}
.item1 {
  grid-column: 1 / span 2;
  grid-row: 1 / span 2;

  width: 100%;
  height: 100%;

  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
}

.item1-content {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 100%; 
}

.thumbnail-banner{
  display: flex;
  position: absolute; 
  bottom: 0;
  left: 0;
  padding: 8px var(--space-16-x, 16px);
  border-radius: 4px 4px 4px 4px;
  background: var(--color-brand-secondary-6, #EC5E2A);
  justify-content: center;
  align-items: center;
  gap: 8px;

  overflow: hidden;
  color: #FFF;
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%; /* 24px */
  z-index: 1;

  width: 279.19px;
  height: 40px;
}


.image-grid-container-child{
  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  cursor: all-scroll;
  position: relative;
}


.image-grid-container-child :hover:not(.thumbnail-banner):not(.edit-button):not(.delete-button){
  border-radius: var(--radius-rounded-4-px, 4px);
  background-color: rgba(0, 0, 0, 0.5);
}

.image-grid-container-child-content{
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 100%;

  padding: 6.55px;
  gap: 5.24px;
}


.edit-button{
  display: flex;
  padding: 8px;
  justify-content: center;
  align-items: center;

  width: 32px;
  height: 32px;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid #EC5E2A;
  background-color:  #FFF;

  cursor: pointer;

}

.edit-button:hover{
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid #EC5E2A;
  background-color:  #FFF;

 
}

.delete-button{
  display: flex;
  padding: 8px;
  justify-content: center;
  align-items: center;

  width: 32px;
  height: 32px;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid #E11D48;
  background-color:  #FFF;

  cursor: pointer;
}

.delete-button:hover{
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid #E11D48;
  background:  #FFF;
  opacity: 1;

}

.picture-item{
  font-size: 64px;
}


</style>