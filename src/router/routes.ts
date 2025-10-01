const LAYOUTS = {
  DEFAULT: 'DefaultLayout'
}

const routes = [
  {
    path: '/',
    component: () => import('@/views/OrdersView.vue'),
    meta: {
      layout: LAYOUTS.DEFAULT
    }
  },
]

export default routes
