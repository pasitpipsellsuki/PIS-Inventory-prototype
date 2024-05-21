export const routes = [
  {
    path: '/',
    name: 'home',
    // component: () => import('@/views/HomeView.vue'),
    component: () => import('@/views/ListProduct.vue'),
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
    path: '/product-list:query?',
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
    path: '/add-product-type/:type?',
    name: 'add-product',
    component: () => import('@/views/AddProduct.vue'),
    meta: {
      header: 'AddProduct'
    }
  }
]
