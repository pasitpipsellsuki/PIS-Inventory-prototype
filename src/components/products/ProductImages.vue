<template>
  <section>
    <p class="toppic-text">รูปภาพสินค้า</p>
        <div class="container">
            <div class="add-image-container">
                รูปภาพ (1/9)
                <div margin-top="8px">
                    <ssk-button
                        themeColor="info"
                        variant="outline"
                        margin="2"
                        > เพิ่มรูปภาพ 
                    </ssk-button>   
                </div>
            </div>
        </div>
  </section>
</template>

<script setup lang="ts">




</script>

<style scoped>
.container {
    display: flex;
    margin-top: 16px;
    padding: 24px;
    background-color: #F9FAFB;
    border: 1px solid #E5E7EB;
    border-radius: 4px;
}

.toppic-text{
    font-size: 24px;
    margin: 0;
}

.add-image-container{
    background-color: white;
    background-image: url("../../assets/images/UploadImage.png");
    background-size: cover; 
    background-repeat: no-repeat;
    border: 2px  #E5E7EB;
    border-radius: 4px;
    border-style: dotted;
    border-color:  #1B8BF5;
    
    padding: 10px;
    overflow: hidden;
    width: 280px;
    height: 280px;
    font-size: 24px;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

</style>