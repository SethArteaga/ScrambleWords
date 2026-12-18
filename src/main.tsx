import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Toaster } from 'sonner'
// import ClientInformation from './08-use-suspense/ClientInformation'
// import { getUserAction } from './08-use-suspense/api/get-user.action'
//import ProfessionalApp from './09-useContext/ProfessionalApp'
import { ScrambleWords } from './05-useReducer/ScrambleWords'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster/>
    {/* <Suspense fallback={
      <div className='bg-gradient flex flex-col'>
      <h1 className='text-2xl'>Cargando</h1>
      </div>}>
    <ClientInformation getUser={getUserAction(1000)}/>
    </Suspense> */}
    <ScrambleWords/>
  </StrictMode>,
)
