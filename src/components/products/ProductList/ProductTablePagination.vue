<template>
  <div class="table-pagination">

    <div class="item-per-page">
       <p id="item-per-page-text">แสดงต่อหน้า:</p>
       <select class="item-per-page-selection" >
          <option >5</option>
          <option default selected>10</option>
          <option >15</option>
        </select> 
    </div>

    <div class="go-to-page">

       <p id="go-to-page-text">ไปที่หน้า:</p>

       <input type="text" id="go-to-page-input" value="1">
       <button class="go-to-page-button" >
          <ssk-icon name="solid-arrow-right"></ssk-icon>
        </button> 
    </div>
  </div>
</template>

<script setup lang="ts">
  
</script>

<style scoped>
.table-pagination{
  display: flex;
  padding: 20px 24px;
  justify-content: space-between;
  align-items: center;
  flex: 1 0 0;
  align-self: stretch;
}

.item-per-page{
  display: flex;
  width: 200px;
  height: 44px;

  align-items: center;
  justify-items: center;
}
#item-per-page-text{
  width: 79px;
  height: 20px;
  color: var(--color-text-default, #1F2937);
  /* DB HeaventRounded/X - Small/20px - Med */
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%; /* 20px */
}
.item-per-page-selection{  
  /* Reset. */
  border: unset;

  /* Style */
  width: 100%;
  width: 78px;
  height: 44px;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-hover, #D1D5DB);
  background: var(--color-bg-default, #FFF);

  /* custom arrow icon*/ 
  appearance: none;
  background-image: url("../../../assets/images/ChevronDown.svg");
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

.item-per-page-selection:focus,
.item-per-page-selection:active {
  /* Add styles for focused/active state */
  outline: none; /* Remove the default focus outline */
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-state-default, #32A9FF);
}

.go-to-page{
  display: flex;
  width: 200px;
  height: 44px;
  align-items: center;
  justify-items: center;

  justify-content: flex-end;
}

#go-to-page-text{
  color: var(--color-text-default, #1F2937);

  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%; 
  margin-right: 8px;

}

#go-to-page-input{
  width: 44px;
  height: 44px;

  display: flex;
  padding: 12px var(--space-16-x, 16px);
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;

  border-radius: 8px 0px 0px 8px;
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);


  color: var(--color-text-default, #1F2937);
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%; 
}

.go-to-page-button{
  width: 44px;
  height: 44px;

  display: flex;
  padding: 12px;
  justify-content: center;
  align-items: center;
  gap: 10px;

  border-radius: 0px 8px 8px 0px;
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);
}
</style>