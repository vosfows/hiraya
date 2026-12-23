import {useEffect, useState} from 'react'
import {categories, menu} from './menu'

const covers = [0, 7, 15, 19, 24, 30, 39]
const photo = (id:number) => '/img/' + id + '.webp'

export default function MenuSection({index, onSelect}:{
  index:number
  onSelect:(id:number)=>void
}) {
  const group = menu[index]
  const [title, subtitle] = categories[index].split('|')
  const cover = covers[index]
  const [hovered, setHovered] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const target = hovered ?? focused ?? cover
  const [layers, setLayers] = useState([cover])

  useEffect(() => {
    if (layers.at(-1) === target) return
    // Keep the last photo visible while loading. Ignore late loads after the user moves on.
    let current = true
    const next = new Image()
    next.src = photo(target)
    next.decode().then(() => {
      if (current) setLayers([layers[layers.length - 1], target])
    }).catch(() => {})
    return () => { current = false }
  }, [target, layers])

  return <article>
    <div className="menuPhoto">
      {layers.map((id, i) => <img key={id}
        src={photo(id)} loading={layers.length === 1 ? 'lazy' : 'eager'}
        alt={i === layers.length - 1 ? 'Illustration for ' + group.find(item => item.id === id)?.name : ''}
      />)}
    </div>
    <div>
      <small>0{index+1} &nbsp; / &nbsp; {subtitle}</small>
      <h3>{title}</h3>
      <div onPointerLeave={() => setHovered(null)} onPointerCancel={() => setHovered(null)}>
        {group.map(({name, desc, price, id}) =>
          <button key={id}
            onPointerEnter={event => { if (event.pointerType !== 'touch') setHovered(id) }}
            onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setFocused(id) }}
            onBlur={() => setFocused(null)}
            onClick={() => onSelect(id)}>
            <span>{name}<strong>₱{price}</strong></span>{desc}
          </button>
        )}
      </div>
    </div>
  </article>
}
