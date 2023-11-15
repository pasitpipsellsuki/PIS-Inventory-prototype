<template>
  <section>
    <p class="toppic-text">รูปภาพสินค้า</p>
    <div class="main-container">
            <draggable
                :list="items"
                draggable=".image-container-item:not(.add-image-container)"
                item-key="name"
                class="image-container"
                ghost-class="ghost"
                animation="200"
                @start="dragging = true"
                @end="dragging = false"
                @change="handleDragChange"
                >
                <template #item="{ element, index}" >
                  <div 
                  class="image-container-item"
                  :class="{ 
                  'thumbnail-item': index === 0, 
                  'add-image-container' : element.content === 'add-image-template'
                  }"
                  :style="{ 
                  backgroundImage: `url('${element.img_url}')`, 
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: element.img_url ? 'cover' : 'auto',
                  }"
                  >
                    <div 
                    class="image-container-item-content"
                    :class="{ 
                    'thumbnail-item-content': index === 0,
                    'add-image-container-content' : element.content === 'add-image-template'
                    }"
                      @mouseover="setHoveredItem(index)"
                      @mouseleave="setHoveredItem(null)"
                    >
                        <button 
                        class="edit-button"
                        v-if="index === hoveredItem && element.content !== 'add-image-template'"
                        >
                        <ssk-icon 
                        name="outline-pencil" color="#EC5E2A" size="xs"
                        backgroundColor="#ffffff"
                        ></ssk-icon>
                        </button>

                        <button  
                        class="delete-button"
                        v-show="index === hoveredItem && element.content !== 'add-image-template'"
                        @click="deleteImage(index)"
                        >
                        <ssk-icon 
                        name="outline-trash" color="#E11D48" size="xs"
                        backgroundColor="#ffffff"
                        ></ssk-icon>
                        </button>
                        
                        <div 
                        class="add-image-text-button-container"
                        v-if="element.content === 'add-image-template'"
                        >
                          <div
                          class="add-image-text"                        
                          >
                            รูปภาพ({{numberOfItems}}/9)
                          </div>

                          <button 
                          class="add-image-button"
                          :class="{ 'add-image-button-expanded': index === 0 }"
                          @click="uploadImage"
                          >
                            เพิ่มรูปภาพ
                          </button>
                        </div>
                    </div>
                    <div
                    class="thumbnail-banner"
                    v-if="index === 0 && element.content !== 'add-image-template'"
                    >
                    ภาพปก
                    </div>
                  </div>
                </template>
            </draggable>
    </div>
  </section>
</template>

<script setup lang="ts">
import draggable from 'vuedraggable'
import { ref, computed, watchEffect } from 'vue'

const dragging = ref(false);
const hoveredItem = ref(null);
const numberOfItems = computed(() => items.value.length - 1);

const setHoveredItem = (index : any) => {
  hoveredItem.value = index;
};

const items= ref([
        { id: 1, content: '1', img_url: '/src/assets/images/1.jpg' },
        { id: 2, content: '2', img_url: '/src/assets/images/2.jpg' },
        { id: 3, content: '3', img_url: '/src/assets/images/3.jpg' },
        { id: 4, content: '4', img_url: '/src/assets/images/4.jpg' }, 
        { id: 5, content: '5', img_url: '/src/assets/images/5.jpg' },
        { id: 6, content: '6', img_url: '/src/assets/images/6.jpg' },
        { id: 7, content: '7', img_url: '/src/assets/images/7.jpg' },
        { id: 8, content: '8', img_url: '/src/assets/images/8.jpg' },
        { id: 9, content: 'add-image-template', img_url: '' },
])

const handleDragChange = (event: any) => {
  // Ensure that the item with content: 'add-image-template' stays at the last index
  const childAddImageContainerIndex = items.value.findIndex(item => item.content === 'add-image-template');
  if (childAddImageContainerIndex !== -1) {
    // Move the item to the last index
    items.value.splice(childAddImageContainerIndex, 1);
    items.value.push({ id: 9, content: 'add-image-template', img_url: '' });
  }
};

// Log items array whenever it changes
watchEffect(() => {
  console.log('Items array:', items.value);
});

// add or upload image
function uploadImage() {
  if (items.value.length < 9) {
    // Add a new item to the array
    const newId = Math.max(...items.value.map(item => item.id));
    items.value.splice(-1, 0, { id: newId, content: newId.toString(), img_url: `/src/assets/images/${newId}.jpg` });
  } else {
    // Replace the placeholder with a new item
    const newId = Math.max(...items.value.map(item => item.id)) + 1;
    const placeholderIndex = items.value.findIndex(item => item.content === 'add-image-template');
    items.value[placeholderIndex] = { id: newId, content: newId.toString(), img_url: `/src/assets/images/${newId}.jpg` };
  }
}

function deleteImage(index: number) {
  // Ensure that the item being deleted is not the placeholder item
  if (items.value[index].content !== 'add-image-template') {
    items.value.splice(index, 1);
  }
   // Check if the array length is less than 9, add the placeholder item back
  if (items.value.length < 9 && !items.value.some(item => item.content === 'add-image-template')) {
    items.value.push({ id: 9, content: 'add-image-template', img_url: '' });
  }
}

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

.image-container{
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(2, 1fr);

  gap: 16px;
  height: 280px;
  width: 873px;
 
}
.thumbnail-item {
  grid-column: 1 / span 2;
  grid-row: 1 / span 2;

  width: 100%;
  height: 100%;

  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
}

.thumbnail-item-content {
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
  line-height: 100%; 
  z-index: 1;

  width: 279.19px;
  height: 40px;
}

.add-image-container{

}

.add-image-container-content{
  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px dashed var(--color-stroke-link, #1B8BF5);

  background-image: url('src/assets/images/UploadImage.png') ;
  background-repeat: no-repeat;
  background-size: cover;

}
.image-container-item{
  /* this class will effect each item in the container */
  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  cursor: all-scroll;
  position: relative;
}

.image-container-item :hover:not(.thumbnail-banner):not(.edit-button):not(.delete-button):not(.add-image-container-content):not(.add-image-text-button-container):not(.add-image-text):not(.add-image-button){
  /* this class excluded the components that do not need hover background */
  border-radius: var(--radius-rounded-4-px, 4px);
  background-color: rgba(0, 0, 0, 0.5);
}

.image-container-item-content{
  /* this class will effect each small size item in the container */
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 100%;

  padding: 6.55px;
  gap: 5.24px;
}

.add-image-text-button-container{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
}
.add-image-text{
  color: var(--color-text-default, #1F2937);
  text-align: center;

  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%; 
}

.add-image-button{
  color: var(--color-text-link, #1B8BF5);
  width: 74px;
  height: 26px;

  text-align: center;
  font-family: DB HeaventRounded;
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%; 

  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-link, #1B8BF5);
  background: var(--color-bg-default, #FFF);

  cursor: pointer;
}

.add-image-button-expanded{
  color: var(--color-text-link, #1B8BF5);
  width: 109px; 
  height: 40px; 

  text-align: center;
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%; 

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-link, #1B8BF5);
  background: var(--color-bg-default, #FFF);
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
</style>