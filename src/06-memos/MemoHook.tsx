import { useCallback, useState } from "react"
import MyTitle from "./ui/MyTitle"
import MySubtitle from "./ui/MySubtitle";



const MemoHook = () => {

    const [title, setTitle] = useState('Hola');
    const [subTitle, setSubtitle] = useState('Mundo');

    const handleMyAPICall =  useCallback(() => {
        console.log('Llamar a mi API', subTitle)
    },[subTitle]);

  return (
    <div className='bg-gradient flex flex-col gap-4'>
      <h1 className='text-2xl font-thin text-white'>MemoApp</h1>

            <MyTitle title={title} />
            <MySubtitle subtitle={subTitle} callMyAPI={handleMyAPICall} />
            

        <button className='bg-blue-500 text-white px-4 -py-2 rounded-md cursor-pointer'
            onClick={() => setTitle('Hello')}
        >
            Cambiar titulo
        </button>

        <button className='bg-blue-500 text-white px-4 -py-2 rounded-md cursor-pointer'
            onClick={() => setSubtitle('World')}>

            Cambiar Subtitulo
        </button>

    </div>
  )
}

export default MemoHook
