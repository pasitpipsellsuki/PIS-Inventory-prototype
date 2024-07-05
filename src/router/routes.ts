export const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/ListProduct.vue'),
    meta: {
      header: 'Dashboard',
      requireAuth: true
    }
  },
  {
    path: '/add-product/:id?',
    name: 'add-product',
    component: () => import('@/views/AddProduct.vue'),
    meta: {
      header: 'AddProduct',
      requireAuth: true
    }
  },
  {
    path: '/edit-product/:id?',
    name: 'edit-product',
    component: () => import('@/views/EditProduct.vue'),
    meta: {
      header: 'EditProduct',
      requireAuth: true
    }
  },
  {
    path: '/product-list',
    name: 'product-list',
    component: () => import('@/views/ListProduct.vue'),
    meta: {
      header: 'ListProduct',
      requireAuth: true
    }
  },
  {
    path: '/select-product-type',
    name: 'select-product-type',
    component: () => import('@/views/SelectProductType.vue'),
    meta: {
      header: 'SelectProductType',
      requireAuth: true
    }
  },
  {
    path: '/add-product-type/:type?',
    name: 'add-product',
    component: () => import('@/views/AddProduct.vue'),
    meta: {
      header: 'AddProduct',
      requireAuth: true
    }
  },
  {
    path: '/session-expired',
    name: 'session-expired',
    component: () => import('@/views/SessionExpired.vue'),
    meta: {
      header: 'sessionExpired'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'page-not-found',
    component: () => import('@/views/PageNotFound.vue'),
    meta: {
      header: 'pageNotFound'
    }
  }
]
