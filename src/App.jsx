import { Route, Routes} from 'react-router-dom';
import Layout from './pages/Layout';
import Index from './pages/Index.jsx';
import Missing from './components/General/Missing';
import useTitle from './hooks/useTitle';
import { Analytics } from '@vercel/analytics/react';

function App() {
  useTitle('Youssef Ramadan | Portfolio')

  return (
    <>
      <Routes>
        <Route path='/' element={<Layout />}>
        
            <Route index element={<Index />} />
          
        </Route>

        <Route path='*' element={<Missing msg={'404'} msg2={`We can't find that page.`}/>} />

      </Routes>
      <Analytics />
    </>
  )
}

export default App
