export const routes = [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: {
        header: 'Dashboard'
        }
    },
    {
      path: '/add-product',
      name: 'add-product',
      component: () => import('@/views/AddProduct.vue'),
      meta: {
        header: 'AddProduct'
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
]