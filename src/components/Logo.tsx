import { AiFillRedditCircle } from 'react-icons/ai'

export default function Logo() {
  return (
     <div className="logo flex gap-1 md:text-primary-light text-primary items-center">
      <span className='text-xl md:block hidden'><AiFillRedditCircle /></span>
      <span className='font-logo font-bold md:text-xl text-sm'>ApplyFlow</span>
    </div>
  )
}
