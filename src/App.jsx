import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { UIProvider } from './context/UIContext'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <UIProvider>
                <AppRoutes />
                <Toaster
                  position="bottom-center"
                  gutter={10}
                  toastOptions={{
                    duration: 2600,
                    style: {
                      background: '#292929',
                      color: '#FFF8EF',
                      borderRadius: '999px',
                      padding: '10px 18px',
                      fontSize: '13.5px',
                      fontFamily: '"DM Sans", sans-serif',
                      boxShadow: '0 18px 40px -18px rgba(41,41,41,.6)',
                    },
                    success: { iconTheme: { primary: '#B8D8C0', secondary: '#292929' } },
                    error: { iconTheme: { primary: '#F5B99C', secondary: '#292929' } },
                  }}
                />
              </UIProvider>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
