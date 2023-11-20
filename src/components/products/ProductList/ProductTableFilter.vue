<template>
  <div class="table-filter-container">
    <div class="left-container">
        <select class="product-category-selection" >
          <option default selected>หมวดหมู่สินค้า</option>
          <option >หมวดหมู่ 1 </option>
          <option >หมวดหมู่ 2</option>
        </select>

        <div id="input-container">
        <input 
        id="search-field"
        placeholder="ชื่อสินค้า,รหัสสินค้า"
        />
        <img src="../../../assets/images/MagnifyingGlass.svg" id="input-img">

        </div>
       
    </div>

    <div class="right-container">
      <select class="product-filter-selection" >
          <option default selected>Fliter</option>
      </select>
    </div>
  </div>
</template>

<script setup lang="ts">


</script>

<style scoped>
.table-filter-container{
  display: flex;
  padding: 20px 24px;
  justify-content: space-between;
  align-items: center;
  align-self: stretch;

  height: 80px;

  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
}

.product-category-selection{  
  /* Reset. */
  border: unset;

  /* Style */
  width: 100%;
  width: 180px;
  height: 40px;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-hover, #D1D5DB);
  background: var(--color-bg-default, #FFF);

  /* custom arrow icon*/ 
  appearance: none;
  background-image: url("../../../assets/images/ChevronDownSmall.svg");
  background-repeat: no-repeat;
  background-position: right 1.0rem top 50%;
  background-size: 24px 24px;

  /* layout */ 
 
  padding: 8px 16px;
 

  /* text */
  overflow: hidden;
  color: var(--color-text-default, #1F2937);
  text-overflow: ellipsis;
  white-space: nowrap;

  /* DB HeaventRounded/Base/24px - Regular */
  font-family: DB HeaventRounded;
  font-size: 23px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%; /* 24px */ 
}

.product-category-selection:focus,
.product-category-selection:active {
  /* Add styles for focused/active state */
  outline: none; /* Remove the default focus outline */
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-state-default, #32A9FF);

}

.product-filter-selection{
   /* Reset. */
   border: unset;

    /* Style */
    width: 100%;
    width: 166px;
    height: 40px;
    border-radius: var(--radius-rounded-8-px, 8px);
    border: 1px solid var(--color-stroke-hover, #D1D5DB);
    background: var(--color-bg-default, #FFF);

    /* custom arrow icon*/ 
    appearance: none;
    background-image: url("../../../assets/images/ChevronDownSmall.svg");
    background-repeat: no-repeat;
    background-position: right 1.0rem top 50%;
    background-size: 24px 24px;

    /* layout */ 
    padding: 8px 16px;


    /* text */
    overflow: hidden;
    color: var(--color-text-default, #1F2937);
    text-overflow: ellipsis;
    white-space: nowrap;

    /* DB HeaventRounded/Base/24px - Regular */
    font-family: DB HeaventRounded;
    font-size: 23px;
    font-style: normal;
    font-weight: 400;
    line-height: 100%; /* 24px */ 
  }

.product-filter-selection:focus,
.product-filter-selection:active {
  outline: none; 
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-state-default, #32A9FF);
}

#input-container { 
    position:relative;
    padding:0;
    margin:0;
}

#input-img{
    position:absolute;
    bottom:8px;
    left:10px;
    width:24px;
    height:24px;
}

#search-field{
  display: flex;
  height: 40px;
  padding: 8px 40px;
  align-items: center;
  gap: 8px;
  align-self: stretch;

  width: 300px;
  height: 40px;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);
  caret-color: #32A9FF;

  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%; 
}

#search-field:focus,

#search-field:active{
  outline: none; 
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-state-default, #32A9FF);
}
.left-container{
  display: flex;
  gap: 16px;
}

.right-container{

}
</style>