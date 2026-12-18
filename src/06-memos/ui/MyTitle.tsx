import { memo } from "react";

interface Props {
    title: string;
}

const MyTitle = memo(({title}: Props) => {
    console.log('MyTitle re-render')
  return (
    <h1 className='text-3xl'>
      {title}
    </h1>
  )
})

export default MyTitle
