import {useRef,useState} from 'react'
import {FiMaximize,FiMinus,FiPlus,FiRefreshCw} from 'react-icons/fi'

export default function Inspector({src,name}){
 const box=useRef(), drag=useRef()
 const [zoom,setZoom]=useState(1), [pan,setPan]=useState([0,0]), [expanded,setExpanded]=useState(false)
 function reset(){ setZoom(1);setPan([0,0]) }
 async function expand(){
  if(document.fullscreenElement) return document.exitFullscreen()
  if(expanded) return setExpanded(false)
  try {await box.current.requestFullscreen()} catch {setExpanded(true)}
 }
 return <div ref={box} className={'inspector '+(expanded?'expanded':'')}>
 <img src={src} alt={name} draggable={false}
 style={{transform:'translate('+pan[0]+'px,'+pan[1]+'px) scale('+zoom+')',touchAction:zoom>1?'none':'pan-y',cursor:zoom>1?'grab':'zoom-in'}}
 onDoubleClick={()=>zoom===1?setZoom(2):reset()}
 onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag.current=[e.clientX-pan[0],e.clientY-pan[1]]}}
 onPointerMove={e=>{
 if(zoom<=1||!e.currentTarget.hasPointerCapture(e.pointerId))return
 const clamp=(x,size)=>Math.sign(x)*Math.min(Math.abs(x),size*(zoom-1)/2)
 setPan([clamp(e.clientX-drag.current[0],box.current.clientWidth),clamp(e.clientY-drag.current[1],box.current.clientHeight)])
 }}/>
 <div className="tools">
 <button aria-label="Zoom out" disabled={zoom<=1} onClick={()=>{setZoom(zoom-.5);setPan([0,0])}}><FiMinus/></button>
 <button aria-label="Reset view" onClick={reset}><FiRefreshCw/> {zoom*100}%</button>
 <button aria-label="Zoom in" disabled={zoom>=5} onClick={()=>setZoom(zoom+.5)}><FiPlus/></button>
 <button aria-label="Toggle fullscreen" onClick={expand}><FiMaximize/></button>
 </div></div>
}
