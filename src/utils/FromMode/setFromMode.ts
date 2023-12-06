export function setFromMode(mode: any){
  if (mode == 'edit'){
    storeAddProduct.isFormModeEdit = true;
    storeAddProduct.isFormModeAdd = false;
  }
  else if (mode == 'add'){
    storeAddProduct.isFormModeEdit = false;
    storeAddProduct.isFormModeAdd = true;
  }
}