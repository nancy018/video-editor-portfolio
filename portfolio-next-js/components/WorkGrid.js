'use client'
import WorkCard from './WorkCard'
const items = [
  { id: '1', title: 'Brand Reel', thumbnail: '/thumbnails/1.jpg', video: '/videos/1.mp4' },
  { id: '2', title: 'Social Series', thumbnail: '/thumbnails/2.jpg', video: '/videos/2.mp4' },
  { id: '3', title: 'Product Ad', thumbnail: '/thumbnails/3.jpg', video: '/videos/3.mp4' }
]
export default function WorkGrid(){
  return (
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map(i => <WorkCard key={i.id} item={i} />)}
    </div>
  )
}
