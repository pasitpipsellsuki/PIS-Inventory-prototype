export const routes = [
  {
    path: '/',
    name: 'home',
    // component: () => import('@/views/HomeView.vue'),
    component: () => import('@/views/AddPhysicalProduct.vue'),
    meta: {
      header: 'Dashboard'
    }
  },
  {
    path: '/add-product/:id?',
    name: 'add-product',
    component: () => import('@/views/AddProduct.vue'),
    meta: {
      header: 'AddProduct'
    }
  },
  {
    path: '/edit-product/:id?',
    name: 'edit-product',
    component: () => import('@/views/EditProduct.vue'),
    meta: {
      header: 'EditProduct'
    }
  },
  {
    path: '/product-list',
    name: 'product-list',
    component: () => import('@/views/ListProduct.vue'),
    meta: {
      header: 'ListProduct'
    }
  },
  {
    path: '/select-product-type',
    name: 'select-product-type',
    component: () => import('@/views/SelectProductType.vue'),
    meta: {
      header: 'SelectProductType'
    }
  },
  {
    path: '/add-physical-product',
    name: 'add-physical-product',
    component: () => import('@/views/AddPhysicalProduct.vue'),
    meta: {
      header: 'AddPhysicalProduct'
    }
  },
  {
    path: '/add-digital-product',
    name: 'add-digital-product',
    component: () => import('@/views/AddDigitalProduct.vue'),
    meta: {
      header: 'AddDigitalProduct'
    }
  },
  {
    path: '/add-service-product',
    name: 'add-service-product',
    component: () => import('@/views/AddServiceProduct.vue'),
    meta: {
      header: 'AddServiceProduct'
    }
  }
]
